const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { once } = require("node:events");

test("archive preserves invoices and documents and settles dues and deposits independently", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "pg-archive-"));
  process.env.PG_PRIVATE_DIR = root;
  delete process.env.NODE_ENV;
  const security = require("../lib/security");
  let server, base, cookie = "", csrf = "";
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  const tenant = { id: "resident", tenantId: "resident", buildingId: "default-building", room: "101",
    bed: "A", name: "Synthetic Resident", joiningDate: "2025-01-01", isActive: true, securityDeposit: 1000,
    idProofFile: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aYH8AAAAASUVORK5CYII=" };
  const invoices = [1000, 300].map((amount, i) => ({
    id: `invoice-${i}`, tenantId: tenant.id, buildingId: tenant.buildingId, billingMonth: `2025-0${i + 1}`,
    rentAmount: amount, totalAmount: amount, paidAmount: 0, remainingAmount: amount, payments: []
  }));
  async function seed(label, data) {
    const email = `archive-${label}@example.invalid`;
    const password = `Synthetic-${randomUUID()}`;
    const owner = await security.createOwner(email, password);
    const folder = security.ownerDirectory(owner.id);
    await fs.mkdir(folder, { recursive: true });
    await fs.writeFile(path.join(folder, "buildings.json"), JSON.stringify([{ id: "default-building", name: "Synthetic PG" }, { id: "annex", name: "Annex" }]));
    await fs.writeFile(path.join(folder, "tenants.json"), JSON.stringify(data));
    await security.updateAuth(auth => { auth.users.find(user => user.id === owner.id).storageReady = true; });
    return { email, password, file: path.join(folder, "tenants.json") };
  }
  async function start() {
    server = require("../server").listen(0, "127.0.0.1");
    await once(server, "listening");
    base = `http://127.0.0.1:${server.address().port}`;
  }
  const stop = () => new Promise(resolve => server.close(resolve));
  async function request(route, body, key = randomUUID()) {
    const response = await fetch(base + route, {
      method: body === undefined ? "GET" : "POST",
      headers: { Cookie: cookie, "X-CSRF-Token": csrf, "Content-Type": "application/json", "Idempotency-Key": key },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    return { response, status: response.status,
      data: response.headers.get("content-type")?.includes("json") ? await response.json() : await response.arrayBuffer() };
  }
  async function login(owner) {
    const result = await request("/api/auth/login", { email: owner.email, password: owner.password });
    assert.equal(result.status, 200);
    cookie = result.response.headers.get("set-cookie").split(";")[0];
    csrf = result.data.csrfToken;
  }
  const archive = "/api/tenants/resident/archive";
  const settle = (type, amount, options = {}, key) =>
    request(archive + "/settlement", { type, amount, date, reason: "Synthetic audit reason", ...options }, key);
  try {
    const legacyHistory = [{ refundAmount: 1000, refundDate: "2025-02-01", refundMode: "Cash" }];
    const legacy = { id: "legacy-resident", buildingId: "default-building", name: "Synthetic Legacy Resident",
      isActive: false, vacateDate: "2025-02-01", securityDeposit: 1000, settlementHistory: legacyHistory };
    const legacyRoute = "/api/tenants/legacy-resident/archive/settlement";
    const owner = await seed("a", { tenants: [tenant, legacy], invoices, rooms: [
      { id: "room", buildingId: "default-building", roomNumber: "101", roomType: "Single Sharing", totalBedCapacity: 1, monthlyRent: 1000 }
    ] });
    const other = await seed("b", { tenants: [], invoices: [] });
    await start();
    assert.equal((await request(legacyRoute, { type: "verify-history" })).status, 401);
    await login(owner);
    assert.equal((await request(legacyRoute, { type: "receipt", amount: "1000", reason: "Original deposit verified" })).status, 200);
    const verification = { type: "verify-history", outcome: "full", amount: "1000", reviewed: true,
      historicalDate: "2025-02-01", mode: "Cash", reason: "Historical refund verified" };
    assert.equal((await request(legacyRoute + "?buildingId=annex", verification)).status, 404);
    assert.equal((await request(legacyRoute, { type: "refund", amount: "1", reason: "Should be blocked" })).status, 400);
    assert.equal((await request(legacyRoute, verification)).data.summary.pendingRefund, 0);
    assert.equal((await request("/api/tenants/resident/vacate", { vacateDate: date, otherCharges: "20" })).status, 200);
    assert.equal((await request("/api/tenants/resident/vacate", { vacateDate: date, otherCharges: "20" })).data.replayed, true);
    assert.equal((await request(archive + "?buildingId=annex")).status, 404);
    assert.equal((await request(archive)).data.summary.outstanding, 1320);
    assert.equal((await request(archive)).data.summary.pendingRefund, null);
    const document = await request(archive + "/documents/id-proof");
    assert.equal(document.status, 200);
    assert.match(document.response.headers.get("content-disposition"), /^attachment/);
    assert.equal((await request(archive + "/documents/id-proof?buildingId=annex")).status, 404);
    const rooms = (await request("/api/rooms")).data.rooms;
    assert.equal(rooms[0].occupiedBeds, 0);
    await request("/api/invoices/generate", { month: "2025-03" });
    assert.equal((await request("/api/invoices")).data.invoices.length, 3);
    const receipt = await settle("receipt", "1000");
    assert.equal(receipt.data.summary.pendingRefund, 1000);
    const key = randomUUID();
    const pair = await Promise.all([settle("refund", "200.10", { mode: "Bank Transfer" }, key), settle("refund", "200.10", { mode: "Bank Transfer" }, key)]);
    assert.deepEqual(pair.map(item => item.data.replayed).sort(), [false, true]);
    assert.equal((await settle("deduction", "50")).data.summary.pendingRefund, 749.9);
    assert.equal((await settle("offset", "300", { invoiceId: "invoice-1" })).status, 400);
    const offset = await settle("offset", "300", { approved: true, invoiceId: "invoice-1" });
    assert.equal(offset.data.summary.pendingRefund, 449.9);
    assert.equal(offset.data.summary.outstanding, 1020);
    assert.equal(offset.data.summary.actualPayments, 0);
    const offsetEvent = offset.data.summary.events.at(-1);
    assert.equal((await request(`/api/invoices/invoice-1/payments/${offsetEvent.invoicePaymentId}/reverse`, {})).status, 400);
    assert.equal((await settle("reverse", undefined, { reverseId: offsetEvent.id })).data.summary.outstanding, 1320);
    const refund = pair[0].data.summary.events.at(-1);
    assert.equal((await settle("reverse", undefined, { reverseId: refund.id })).data.summary.refunded, 0);
    assert.equal((await settle("reverse", undefined, { reverseId: refund.id })).status, 400);
    assert.equal((await settle("refund", "950", { mode: "Cash" })).data.summary.pendingRefund, 0);
    const cash = await request("/api/invoices/invoice-0/pay", { type: "partial", amount: "500", paymentMode: "Cash" });
    assert.equal(cash.status, 200);
    assert.equal((await request(archive)).data.summary.actualPayments, 500);
    assert.equal((await request(`/api/invoices/invoice-0/payments/${cash.data.invoice.payments.at(-1).id}/reverse`, {})).status, 200);
    for (const invoice of (await request("/api/invoices")).data.invoices) {
      assert.equal((await request(`/api/invoices/${invoice.id}/pay`, { type: "full" })).status, 200);
    }
    assert.equal((await settle("complete")).data.summary.status, "Settled");
    await stop();
    await start();
    await login(owner);
    assert.equal((await request("/api/tenants/legacy-resident/archive")).data.summary.refunded, 1000);
    assert.equal((await request(archive)).data.summary.completionDate, date);
    const stored = JSON.parse(await fs.readFile(owner.file, "utf8"));
    assert.deepEqual(stored.tenants.find(item => item.id === legacy.id).settlementHistory, legacyHistory);
    for (const invoice of stored.invoices.filter(item => item.type !== "exit-charge")) {
      const { settlementEvents, ...original } = invoice;
      assert.deepEqual(original, invoices.find(item => item.id === invoice.id));
    }
    await login(other);
    assert.equal((await request(legacyRoute, verification)).status, 404);
    assert.equal((await request(archive)).status, 404);
    assert.equal((await request(archive + "/documents/id-proof")).status, 404);
    assert.equal((await settle("receipt", "100")).status, 404);
  } finally {
    if (server?.listening) await stop();
    if (path.dirname(root) === os.tmpdir() && path.basename(root).startsWith("pg-archive-")) await fs.rm(root, { recursive: true, force: true });
  }
});
