const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { rehearse } = require("../lib/staging-migration");
const { review, recordDecision } = require("../lib/staging-review");

async function fixture() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "pg-stage-test-"));
  const source = path.join(root, "source");
  const destination = path.join(root, "private");
  await fs.mkdir(source);
  await fs.mkdir(destination);
  const records = {
    "tenants.json": {
      tenants: [{ id: "t-1", isActive: false, securityDeposit: 100, settlementHistory: [{ refundAmount: 100 }], idProofFile: "legacy/external.pdf" }],
      invoices: [{ id: "i-1", tenantId: "t-1", billingMonth: "2026-01", totalAmount: 100.01, paidAmount: 40.02, remainingAmount: 59.99,
        payments: [{ id: "p-1", invoiceId: "i-1", amount: 40.02 }] }],
      rooms: [{ id: "r-1", totalBedCapacity: 3 }]
    },
    "buildings.json": [{ id: "default-building" }],
    "settings.json": { commonMeterExclusions: { excludedRooms: ["101"] } }
  };
  for (const [name, record] of Object.entries(records)) await fs.writeFile(path.join(source, name), JSON.stringify(record, null, 2));
  const cleanup = async () => {
    if (path.dirname(root) === os.tmpdir() && path.basename(root).startsWith("pg-stage-test-")) await fs.rm(root, { recursive: true, force: true });
  };
  return { source, destination, root, records, cleanup };
}

test("backup, restored data and inactive staging copies preserve every byte and paise", async t => {
  const f = await fixture();
  t.after(f.cleanup);
  const manifest = await rehearse(f.source, f.destination);
  assert.equal(manifest.activated, false);
  assert.equal(manifest.restoreVerified, true);
  const controls = manifest.controls["default-building"];
  assert.equal(controls.paise.remainingAmount, "5999");
  assert.equal(controls.paise.legacyPaymentRows, "4002");
  assert.equal(controls.counts.recordedBedCapacity, 3);
  assert.equal(controls.counts.unknownRefundBalance, 1);
  for (const name of Object.keys(f.records)) {
    const original = await fs.readFile(path.join(f.source, name));
    for (const copy of ["backup", "restore-drill", path.join("owners", manifest.stagingOwnerId)]) {
      assert.deepEqual(await fs.readFile(path.join(f.destination, copy, name)), original);
    }
  }
  assert.deepEqual((await fs.readdir(f.destination)).sort(), ["backup", "manifest.json", "owners", "restore-drill", "review.json"]);
  await assert.rejects(rehearse(f.source, f.destination), /overwrite/);
  const second = path.join(f.root, "second");
  await fs.mkdir(second);
  assert.deepEqual((await rehearse(f.source, second)).controls, manifest.controls);
});

test("reconciliation decisions append without touching staged financial history or copying an external document", async t => {
  const f = await fixture();
  t.after(f.cleanup);
  const manifest = await rehearse(f.source, f.destination);
  const staged = path.join(f.destination, "owners", manifest.stagingOwnerId);
  const snapshot = await fs.readFile(path.join(staged, "tenants.json"));
  const { data } = await review(f.destination);
  assert.ok(data.cases.some(item => item.reason.includes("private mapping")));
  const entry = data.cases.find(item => item.reason.includes("deposit"));
  const id = await recordDecision(f.destination, entry.id, "defer", "Synthetic evidence pending");
  assert.equal(await recordDecision(f.destination, entry.id, "defer", "Synthetic evidence pending"), id);
  await recordDecision(f.destination, entry.id, "correct", "Synthetic evidence recorded");
  const events = (await review(f.destination)).data.events;
  assert.equal(events.length, 2);
  assert.equal(events[1].supersedes, id);
  assert.ok(events.every(event => event.applied === false));
  assert.deepEqual(await fs.readFile(path.join(staged, "tenants.json")), snapshot);
  await assert.rejects(fs.stat(path.join(staged, "legacy", "external.pdf")), { code: "ENOENT" });
});

test("cross-building references are rejected before creating staging files", async t => {
  const f = await fixture();
  t.after(f.cleanup);
  f.records["buildings.json"].push({ id: "annex" });
  f.records["tenants.json"].invoices[0].buildingId = "annex";
  for (const [name, record] of Object.entries(f.records)) await fs.writeFile(path.join(f.source, name), JSON.stringify(record));
  await assert.rejects(rehearse(f.source, f.destination), /cross-building/);
  assert.deepEqual(await fs.readdir(f.destination), []);
});
