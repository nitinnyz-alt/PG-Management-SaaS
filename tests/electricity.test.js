const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");
const { once } = require("node:events");
const { randomUUID } = require("node:crypto");
const meter = require("../lib/electricity");

test("meter math is exact for decimal readings, rates and replacement segments", () => {
  assert.equal(meter.calculate("14150.2", "14200.4", "1.005").totalPaise, 5045);
  assert.equal(meter.calculate("0", "1", "0.005").totalPaise, 1);
  assert.equal(meter.replacement("15000", "15020", "0", "10", "1.05", "Meter replaced").totalPaise, 3150);
  for (const value of ["NaN", "Infinity", "-1", "3e2", "1.0000001"]) assert.throws(() => meter.calculate("0", value, "1"));
  assert.throws(() => meter.calculate("22", "5", "1"));
});

test("every paise is assigned once for single, double, triple and larger occupancy", () => {
  for (const count of [1, 2, 3, 4, 12]) {
    const participants = Array.from({ length: count }, (_, i) => ({ id: `t-${i}`, room: i < 2 ? "101" : "102" }));
    for (const method of ["occupied-rooms", "occupied-tenants"]) {
      const allocations = meter.allocate(1001, participants, method);
      assert.equal(allocations.length, count);
      assert.equal(allocations.reduce((sum, item) => sum + item.amountPaise, 0), 1001);
      assert.deepEqual(meter.allocate(1001, [...participants].reverse(), method), allocations);
    }
  }
});

test("Rs. 1000 divided among three tenants preserves all 100000 paise", () => {
  const total = meter.calculate("1000", "1100", "10").totalPaise;
  const shares = meter.allocate(total, ["c", "a", "b"].map(id => ({ id })));
  assert.deepEqual(shares, [{ id: "a", amountPaise: 33334 }, { id: "b", amountPaise: 33333 }, { id: "c", amountPaise: 33333 }]);
  assert.equal(shares.reduce((total, share) => total + share.amountPaise, 0), 100000);
});

test("reading snapshots, exclusions, continuity and invoice integrity across owners and buildings", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "pg-electricity-"));
  process.env.PG_PRIVATE_DIR = root;
  delete process.env.NODE_ENV;
  const security = require("../lib/security");
  let server, base, cookie = "", csrf = "";
  async function seed(name, tenants, rooms) {
    const email = `electricity-${name}@example.invalid`, password = `Synthetic-${randomUUID()}`;
    const owner = await security.createOwner(email, password);
    const dir = security.ownerDirectory(owner.id);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, "buildings.json"), JSON.stringify([{ id: "default-building", name: "Main" }, { id: "annex", name: "Annex" }]));
    await fs.writeFile(path.join(dir, "settings.json"), JSON.stringify({ commonMeterBillingEnabled: true }));
    const file = path.join(dir, "tenants.json");
    await fs.writeFile(file, JSON.stringify({ tenants, rooms, invoices: [] }));
    await security.updateAuth(state => { state.users.find(user => user.id === owner.id).storageReady = true; });
    return { email, password, file };
  }
  async function start() {
    server = require("../server").listen(0, "127.0.0.1");
    await once(server, "listening");
    base = `http://127.0.0.1:${server.address().port}`;
  }
  const stop = () => new Promise(resolve => server.close(resolve));
  const request = async (url, body) => {
    const response = await fetch(base + url, { method: body === undefined ? "GET" : "POST",
      headers: { Cookie: cookie, "X-CSRF-Token": csrf, "Content-Type": "application/json", "Idempotency-Key": randomUUID() },
      body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: response.status, response, data: await response.json() };
  };
  async function login(account) {
    const result = await request("/api/auth/login", { email: account.email, password: account.password });
    assert.equal(result.status, 200);
    cookie = result.response.headers.get("set-cookie").split(";")[0];
    csrf = result.data.csrfToken;
  }
  const roomRoute = "/api/electricity/rooms";
  const common = "/api/electricity/common-meter";
  const month = "2025-05";
  const bill = { month, room: "101", previousReading: "100", currentReading: "101", ratePerUnit: "10.01" };
  const resident = (id, buildingId, room) => ({ id, name: id, buildingId, room, monthlyRent: 1000, isActive: true, joiningDate: "2025-01-01" });
  try {
    const owner = await seed("a", ["a", "b", "c"].map(id => resident(id, "default-building", "101"))
      .concat(resident("annex-a", "annex", "101"), resident("vacated", "default-building", "101")).map(row =>
        row.id === "vacated" ? { ...row, isActive: false, status: "Vacated", vacateDate: "2025-04-01" } : row),
    ["default-building", "annex"].flatMap(buildingId => ["101", "102"].map(roomNumber => ({
      id: buildingId + roomNumber, buildingId, roomNumber, totalBedCapacity: 4, roomType: "Four Sharing", monthlyRent: 1000
    }))));
    const other = await seed("b", [], []);
    await start();
    await login(owner);
    assert.equal((await request(roomRoute, { ...bill, participantCount: 2 })).status, 400);
    assert.equal((await request(roomRoute, { ...bill, participantTenantIds: ["a", "vacated"] })).status, 400);
    const pair = await Promise.all([request(roomRoute, bill), request(roomRoute, bill)]);
    assert.deepEqual(pair.map(result => result.status).sort(), [201, 409]);
    assert.deepEqual(pair.find(result => result.status === 201).data.entry.allocations.map(item => item.amountPaise), [334, 334, 333]);
    assert.equal((await request(roomRoute, { ...bill, month: "2025-06", previousReading: "0", currentReading: "102" })).status, 400);
    assert.equal((await request(roomRoute, { ...bill, month: "2025-06", previousReading: "101", currentReading: "102" })).status, 201);

    assert.equal((await request("/api/settings?buildingId=default-building", { commonMeterExclusions: { excludedRooms: [], excludedTenants: ["b"] } })).status, 200);
    assert.equal((await request("/api/settings?buildingId=annex", { commonMeterExclusions: { excludedRooms: ["101"], excludedTenants: [] } })).status, 200);
    const commonBill = { month, meterName: "Main", previousReading: 0, currentReading: 1, ratePerUnit: "1.01", distributionMethod: "occupied-rooms" };
    const commonSaved = await request(common, commonBill);
    assert.equal(commonSaved.status, 201, commonSaved.data.message);
    assert.deepEqual(commonSaved.data.commonMeterEntry.allocations, [{ id: "a", amountPaise: 51 }, { id: "c", amountPaise: 50 }]);
    assert.equal((await request(common, commonBill)).status, 409);
    assert.equal((await request(common + "?buildingId=annex", commonBill)).status, 400);
    await request("/api/settings?buildingId=default-building", { commonMeterExclusions: { excludedRooms: ["101"], excludedTenants: [] } });

    await stop();
    const stored = JSON.parse(await fs.readFile(owner.file, "utf8"));
    const moved = stored.tenants.find(tenant => tenant.id === "a");
    moved.room = "102";
    moved.roomHistory.push({ action: "moved", date: "2025-06-15", fromRoom: "101", room: "102" });
    await fs.writeFile(owner.file, JSON.stringify(stored));
    await start();
    await login(owner);
    assert.equal((await request(roomRoute, { ...bill, room: "102" })).status, 409);
    const generated = await request("/api/invoices/generate", { month });
    assert.equal(generated.status, 201);
    assert.deepEqual(generated.data.invoices.map(invoice => [invoice.tenantId, invoice.electricityBill]), [["a", 3.85], ["b", 3.34], ["c", 3.83]]);
    const invoice = generated.data.invoices[0];
    const paid = await request(`/api/invoices/${invoice.id}/pay`, { type: "electricity" });
    assert.equal(paid.data.invoice.remainingAmount, 1000);
    assert.equal((await request("/api/invoices/generate", { month })).data.invoices.length, 0);
    const next = await request("/api/invoices/generate", { month: "2025-07" });
    assert.ok(next.data.invoices.every(item => item.electricityBill === 0));
    const late = await request(roomRoute, { ...bill, month: "2025-07", previousReading: "102", currentReading: "103" });
    assert.equal(late.status, 201);
    const review = await request("/api/invoices/generate", { month: "2025-07" });
    assert.equal(review.data.electricityReview.length, 2);
    const correction = { tenantId: "b", sourceId: late.data.entry.id, approved: true, reason: "Reading posted after finalization" };
    const correctionResult = await request("/api/invoices/electricity-correction", correction);
    assert.equal(correctionResult.status, 201);
    assert.equal(correctionResult.data.invoice.electricityBill, 5.01);
    assert.equal((await request("/api/invoices/electricity-correction", correction)).data.replayed, true);
    const saved = JSON.parse(await fs.readFile(owner.file, "utf8"));
    assert.deepEqual(saved.invoices.find(item => item.id === next.data.invoices.find(item => item.tenantId === "b").id),
      next.data.invoices.find(item => item.tenantId === "b"));
    const sharedRoute = "/api/electricity/shared-groups";
    const shared = { ...bill, month: "2025-08", groupName: "Shared synthetic meter", meterNumber: "SHARED-01",
      linkedRooms: ["101", "102"], previousReading: 0, currentReading: 100, ratePerUnit: "10" };
    const sharedResult = await request(sharedRoute, shared);
    assert.equal(sharedResult.status, 201);
    assert.deepEqual(sharedResult.data.sharedMeterGroup.allocations,
      [{ id: "b", amountPaise: 25000 }, { id: "c", amountPaise: 25000 }, { id: "a", amountPaise: 50000 }]);
    assert.equal((await request(sharedRoute, { ...shared, meterNumber: "SHARED-02" })).status, 409);
    assert.equal((await request(roomRoute, { ...bill, month: "2025-08", previousReading: 103, currentReading: 104 })).status, 409);
    const replacement = { ...bill, month: "2025-09", previousReading: "103", currentReading: "4", ratePerUnit: "10",
      meterReplacement: true, oldMeterClosing: "105", newMeterOpening: "1" };
    assert.equal((await request(roomRoute, replacement)).status, 400);
    const replaced = await request(roomRoute, { ...replacement, replacementReason: "Synthetic meter replacement" });
    assert.equal(replaced.status, 201);
    assert.equal(replaced.data.entry.totalPaise, 5000);
    assert.ok(replaced.data.entry.meterReplacement.actorId);
    assert.ok(replaced.data.entry.meterReplacement.recordedAt);
    assert.equal((await request(roomRoute, { ...bill, month: "2025-10", previousReading: 4, currentReading: 5 })).status, 201);
    await stop();
    await start();
    await login(owner);
    const persisted = (await request(roomRoute)).data.roomElectricity.find(entry => entry.id === replaced.data.entry.id);
    assert.deepEqual(persisted.meterReplacement, replaced.data.entry.meterReplacement);
    await login(other);
    assert.equal((await request(common)).data.commonMeterEntries.length, 0);
    assert.equal((await request(roomRoute)).data.roomElectricity.length, 0);
  } finally {
    if (server?.listening) await stop();
    if (path.dirname(root) === os.tmpdir() && path.basename(root).startsWith("pg-electricity-")) await fs.rm(root, { recursive: true, force: true });
  }
});
