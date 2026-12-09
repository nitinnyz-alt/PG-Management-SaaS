const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");
const { randomUUID } = require("node:crypto");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const vm = require("node:vm");
const finance = require("../lib/finance");
const { writeJsonAtomic } = require("../lib/owner-storage");

let root, server, app, base, cookie, csrf, file, ownerEmail, ownerPassword;
const original = {
  id: "invoice", tenantId: "example", buildingId: "default-building", billingMonth: "2026-04",
  dueDate: "2026-04-10", rentAmount: 2000.01, electricityBill: 380.05, previousDue: 19.94,
  totalAmount: 2400, totalPayable: 2400, finalInvoiceAmount: 2400, paidAmount: 0, remainingAmount: 2400, payments: []
};
const legacyInvoice = {
  ...original, id: "legacy", paidAmount: 380.05, remainingAmount: 2019.95,
  payments: [{ id: "legacy-transaction", type: "full", amount: 380.05, status: "Completed" }]
};
const url = "/api/invoices/invoice/pay";
const key = () => randomUUID();
async function start() {
  server = app.listen(0, "127.0.0.1");
  await new Promise(resolve => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
}
const stop = () => new Promise(resolve => server.close(resolve));
async function request(route, body, id = key(), method = body === undefined ? "GET" : "POST") {
  const response = await fetch(base + route, {
    method,
    headers: { Cookie: cookie || "", "X-CSRF-Token": csrf || "", "Content-Type": "application/json", "Idempotency-Key": id },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  return { response, status: response.status, data: await response.json() };
}
test.before(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), "pg-finance-"));
  process.env.PG_PRIVATE_DIR = root;
  delete process.env.NODE_ENV;
  const security = require("../lib/security");
  const email = "finance-test@example.invalid";
  const password = `Synthetic-${randomUUID()}`;
  ownerEmail = email;
  ownerPassword = password;
  const owner = await security.createOwner(email, password);
  const directory = security.ownerDirectory(owner.id);
  await fs.mkdir(directory, { recursive: true });
  file = path.join(directory, "tenants.json");
  await writeJsonAtomic(file, { invoices: [original, legacyInvoice], tenants: [
    { id: "example", name: "Synthetic Tenant", buildingId: "default-building", room: "101", isActive: true, monthlyRent: 2000.01 }
  ] });
  await writeJsonAtomic(path.join(directory, "buildings.json"), [{ id: "default-building", name: "Synthetic PG" }, { id: "annex", name: "Synthetic Annex" }]);
  await security.updateAuth(state => { state.users.find(user => user.id === owner.id).storageReady = true; });
  app = require("../server");
  await start();
  const login = await request("/api/auth/login", { email, password });
  assert.equal(login.status, 200);
  cookie = login.response.headers.get("set-cookie").split(";")[0];
  csrf = login.data.csrfToken;
});
test.after(async () => {
  if (server?.listening) await stop();
  if (root && path.dirname(root) === os.tmpdir() && path.basename(root).startsWith("pg-finance-")) {
    await fs.rm(root, { recursive: true, force: true });
  }
});

test("paise validation does not round user input or accept unsafe amounts", () => {
  for (const value of ["1500.001", "1e3", "1,500", "Infinity", "99999999999999999"]) assert.ok(Number.isNaN(finance.paise(value)));
  assert.equal(finance.paise("1500.00"), 150000);
  assert.equal(finance.paise("0.29"), 29);
});

let partial;
test("concurrent and restarted duplicate requests record Rs. 1500 once and preserve the original invoice", async () => {
  const id = key();
  const body = { type: "partial", amount: "1500" };
  const results = await Promise.all([request(url, body, id), request(url, body, id)]);
  assert.deepEqual(results.map(result => result.status), [200, 200]);
  assert.deepEqual(results.map(result => result.data.replayed).sort(), [false, true]);
  const payment = results[0].data.invoice.payments[0];
  partial = payment.id;
  assert.equal(payment.enteredAmount, "1500");
  assert.equal(payment.amountPaise, 150000);
  assert.deepEqual(payment.allocation, { rent: 150000 });
  assert.equal(results[0].data.invoice.remainingAmount, 900);
  await stop();
  delete require.cache[require.resolve("../server")];
  app = require("../server");
  await start();
  assert.equal((await request(url, body, id)).data.replayed, true);
  assert.equal((await request(url, { ...body, amount: "1" }, id)).status, 409);
  const { settlementEvents, ...stored } = JSON.parse(await fs.readFile(file, "utf8")).invoices[0];
  assert.deepEqual(stored, original);
  assert.equal(settlementEvents.length, 1);
});

test("component-only, overpayment, full settlement and reversal conserve the balance", async () => {
  const electricity = await request(url, { type: "electricity" });
  assert.equal(electricity.status, 200);
  assert.equal(electricity.data.invoice.remainingAmount, 519.95);
  assert.equal(electricity.data.invoice.payments.at(-1).amount, 380.05);
  assert.deepEqual(electricity.data.invoice.payments.at(-1).allocation, { electricity: 38005 });
  assert.equal((await request(url, { type: "electricity" })).status, 400);
  const invalid = await request(url, { type: "partial", amount: "520" });
  assert.match(invalid.data.message, /exceeds the outstanding balance/);
  const full = await request(url, { type: "full" });
  assert.equal(full.data.invoice.remainingAmount, 0);
  assert.deepEqual(full.data.invoice.payments.at(-1).allocation, { rent: 50001, other: 1994 });
  const reverse = await request(`/api/invoices/invoice/payments/${partial}/reverse`, {});
  assert.equal(reverse.data.invoice.remainingAmount, 1500);
  assert.equal(reverse.data.invoice.payments[0].status, "Reversed");
  assert.equal(reverse.data.invoice.payments.at(-1).amount, -1500);
  assert.equal((await request(`/api/invoices/invoice/payments/${partial}/reverse`, {})).status, 400);
  const stored = JSON.parse(await fs.readFile(file, "utf8")).invoices[0];
  assert.equal(stored.settlementEvents[0].status, "Partial");
});

test("zero-cash adjustment and legacy payment are reversible without rewriting history", async () => {
  const adjusted = await request(url, { type: "custom", adjustmentAmount: "-0.05", notes: "Synthetic discount" });
  const transaction = adjusted.data.invoice.payments.at(-1);
  assert.equal(adjusted.data.invoice.remainingAmount, 1499.95);
  assert.equal(adjusted.data.invoice.finalInvoiceAmount, 2400);
  assert.equal(transaction.amount, 0);
  const reversed = await request(`/api/invoices/invoice/payments/${transaction.id}/reverse`, {});
  assert.equal(reversed.data.invoice.remainingAmount, 1500);
  assert.equal((await request("/api/invoices/legacy/pay", { type: "electricity" })).status, 400);
  const legacy = await request("/api/invoices/legacy/payments/legacy-transaction/reverse", {});
  assert.equal(legacy.data.invoice.remainingAmount, 2400);
  const { settlementEvents, ...stored } = JSON.parse(await fs.readFile(file, "utf8")).invoices[1];
  assert.deepEqual(stored, legacyInvoice);
  assert.equal(settlementEvents.length, 1);
});

test("staff salary and advance remain exact; final payable is calculated separately", async () => {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  const body = { staffName: "Synthetic staff", role: "Caretaker", phone: "0000000000",
    joiningDate: "2026-04-10", monthlySalary: "5000", advanceTaken: "1.01", paymentStatus: "Pending",
    confirmPayroll: true, advancePaymentDate: today };
  const saved = await request("/api/staff", body);
  assert.ok(saved.status < 300, saved.data.message);
  const staff = JSON.parse(await fs.readFile(file, "utf8")).staff[0];
  assert.equal(staff.monthlySalary, 5000);
  assert.equal(staff.advanceTaken, 1.01);
  assert.equal(staff.finalPayableSalary, 4998.99);
  const summary = (await request("/api/staff-dashboard")).data;
  assert.equal(summary.totalSalaryExpense, 5000);
  assert.equal(summary.totalSalaryPayments, 1.01);
  assert.equal(summary.outstandingSalaryLiability, 4998.99);
  assert.equal((await request("/api/analytics")).data.staffExpense, 5000);
  assert.equal((await request(`/api/staff/${staff.id}`, { ...body, advanceTaken: "1" }, key(), "PUT")).status, 400);
  assert.equal((await request("/api/staff", { ...body, advanceTaken: "5000.01" })).status, 400);
});

test("failed atomic serialization leaves the existing file intact", async () => {
  const target = path.join(root, "atomic-test.json");
  await writeJsonAtomic(target, { original: true });
  const cyclic = {};
  cyclic.self = cyclic;
  await assert.rejects(writeJsonAtomic(target, cyclic));
  assert.deepEqual(JSON.parse(await fs.readFile(target, "utf8")), { original: true });
  assert.equal((await fs.readdir(root)).filter(name => name.endsWith(".tmp")).length, 0);
});

test("distinct parallel payments, expense and meter writes survive one another", async () => {
  const operations = [
    request(url, { type: "partial", amount: "0.01" }),
    request(url, { type: "partial", amount: "0.02" }),
    request("/api/expenses", { title: "Synthetic replacement", category: "Repairs", date: "2026-04-01", amount: 800, paymentMode: "Cash" }),
    request("/api/electricity/rooms", { room: "101", month: "2026-04", previousReading: 100, currentReading: 110, ratePerUnit: 12 })
  ];
  const results = await Promise.all(operations);
  assert.ok(results.every(result => result.status < 300), JSON.stringify(results.map(result => [result.status, result.data.message])));
  const stored = JSON.parse(await fs.readFile(file, "utf8"));
  assert.deepEqual(stored.invoices[0].settlementEvents.slice(-2).map(event => event.amountPaise).sort(), [1, 2]);
  assert.equal(stored.expenses.find(item => item.category === "Repairs").amount, 800);
  assert.equal(stored.roomElectricity[0].totalBill, 120);
  const invoice = (await request("/api/invoices")).data.invoices.find(invoice => invoice.id === "invoice");
  assert.equal(invoice.remainingAmount, 1499.97);
  const previous = JSON.parse(await fs.readFile(file + ".previous", "utf8"));
  assert.ok(previous.invoices[0].settlementEvents.length >= 7);
});

test("regeneration leaves the existing invoice and its settlements intact; a new invoice accepts rent-only", async () => {
  const before = JSON.parse(await fs.readFile(file, "utf8")).invoices;
  assert.equal((await request("/api/invoices/generate", { month: "2026-04" })).status, 201);
  assert.deepEqual(JSON.parse(await fs.readFile(file, "utf8")).invoices, before);
  assert.equal((await request("/api/invoices/generate", { month: "2026-05" })).status, 201);
  const created = JSON.parse(await fs.readFile(file, "utf8")).invoices.find(invoice => invoice.billingMonth === "2026-05");
  const rentOnly = await request(`/api/invoices/${created.id}/pay`, { type: "rent" });
  assert.equal(rentOnly.status, 200);
  assert.equal(rentOnly.data.invoice.paidAmount, 2000.01);
  assert.deepEqual(rentOnly.data.invoice.payments[0].allocation, { rent: 200001 });
});

test("cash-only custom submissions are partial payments; adjustment and mixed entries retain their audit meaning", async () => {
  const plain = await request(url, { type: "custom", amount: "1", adjustmentAmount: "0", notes: "Cash note" });
  assert.equal(plain.data.invoice.payments.at(-1).type, "partial");
  const mixed = await request(url, { type: "custom", amount: "1", adjustmentAmount: "0.05" });
  assert.equal(mixed.data.invoice.payments.at(-1).type, "custom");
  const source = await fs.readFile(path.join(__dirname, "../public/script.js"), "utf8");
  const label = vm.runInNewContext(source.slice(source.indexOf("function formatPaymentType("), source.indexOf("function createPaymentHistoryTable(")) + "\nformatPaymentType");
  assert.equal(label({ type: "custom", amount: 1500 }), "Partial Payment");
  assert.equal(label({ type: "custom", amount: 1500, adjustmentAmount: 1 }), "Payment + Adjustment");
  assert.equal(label({ type: "custom", amount: 0, adjustmentAmount: -1 }), "Custom Adjustment");
});

test("browser retry after a lost response and tab reload reuses the key; a later equal payment gets a new key", async () => {
  const source = await fs.readFile(path.join(__dirname, "../public/script.js"), "utf8");
  const storage = new Map();
  const ids = [];
  const makeClient = () => vm.runInNewContext(source.slice(source.indexOf("const paymentRetries ="), source.indexOf("function showRationMessage(")) + "\nfetchSettlement", {
    crypto: require("node:crypto").webcrypto, TextEncoder,
    sessionStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) },
    async fetchJson(route, options) {
      const id = options.headers["Idempotency-Key"];
      ids.push(id);
      const result = await request(route, JSON.parse(options.body), id);
      assert.equal(result.status, 200);
      if (ids.length === 1) throw new Error("Synthetic lost response after save");
      return result.data;
    }
  });
  const options = { method: "POST", body: JSON.stringify({ type: "partial", amount: "2.00" }) };
  await assert.rejects(makeClient()(url, options), /Synthetic lost response/);
  assert.equal((await makeClient()(url, options)).replayed, true);
  assert.equal((await makeClient()(url, options)).replayed, false);
  assert.equal(ids[0], ids[1]);
  assert.notEqual(ids[1], ids[2]);
  const stored = JSON.parse(await fs.readFile(file, "utf8"));
  assert.equal(stored.invoices[0].settlementEvents.filter(event => event.amountPaise === 200).length, 2);
});

test("payroll mirrors exact payouts once, links manual duplicates and records an auditable reversal", async () => {
  const stored = JSON.parse(await fs.readFile(file, "utf8"));
  const staff = stored.staff[0];
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  const month = date.slice(0, 7);
  const route = `/api/staff/${staff.id}/payroll`;
  const body = { type: "advance", amount: "10.05", date, month, mode: "Cash" };
  assert.equal((await request(route + "?buildingId=annex", body)).status, 404);
  const beforeFailure = await fs.readFile(file, "utf8");
  const backup = file + ".previous";
  const held = backup + ".held";
  await fs.rename(backup, held);
  await fs.mkdir(backup);
  try {
    assert.equal((await request(route, body)).status, 500);
    assert.equal(await fs.readFile(file, "utf8"), beforeFailure);
  } finally {
    await fs.rmdir(backup);
    await fs.rename(held, backup);
  }
  const id = key();
  const pair = await Promise.all([request(route, body, id), request(route, body, id)]);
  assert.deepEqual(pair.map(result => result.status), [200, 200]);
  assert.deepEqual(pair.map(result => result.data.replayed).sort(), [false, true]);
  const advance = pair[0].data.event;
  const partialPay = await request(route, { ...body, type: "salary", amount: "12.20" });
  assert.equal(partialPay.status, 200);
  const finalPay = await request(route, { ...body, type: "salary", amount: "4976.74" });
  assert.equal(finalPay.status, 200);
  const summary = (await request("/api/staff-dashboard")).data;
  assert.equal(summary.totalSalaryExpense, 5000);
  assert.equal(summary.totalSalaryPayments, 5000);
  assert.equal(summary.pendingSalaries, 0);
  const manual = await request("/api/expenses", { title: "Synthetic salary expense", category: "Staff Salary", amount: "10.05", date, paymentMode: "Cash" });
  assert.equal(manual.status, 201);
  assert.equal((await request("/api/expenses/dashboard?filter=all-time")).data.unlinkedSalaryExpenses, 1);
  const link = `/api/expenses/${manual.data.expense.id}/payroll-link`;
  assert.equal((await request(link, { transactionId: advance.id })).status, 200);
  assert.equal((await request(`/api/expenses/${advance.id}`, {}, key(), "PUT")).status, 409);
  const dashboard = (await request("/api/expenses/dashboard?filter=all-time")).data;
  assert.equal(dashboard.totalExpenses, 5800);
  assert.equal((await request("/api/analytics")).data.operationalExpenses, 800);
  for (const event of [finalPay.data.event, partialPay.data.event, advance]) {
    const reversed = await request(route, { month, reverseId: event.id });
    assert.equal(reversed.status, 200);
    assert.equal(reversed.data.event.amountPaise, -event.amountPaise);
    assert.equal((await request(route, { month, reverseId: event.id })).status, 400);
  }
  const saved = JSON.parse(await fs.readFile(file, "utf8"));
  assert.equal(saved.expenses.find(item => item.id === advance.id).transactionStatus, "Reversed");
  assert.equal(saved.expenses.find(item => item.id === advance.id).amountPaise, 1005);
  assert.equal((await request("/api/staff-dashboard")).data.pendingSalaries, 4998.99);
});

test("financial records persist through logout, a new Node process and fresh login, and remain owner-isolated", async () => {
  const before = await fs.readFile(file, "utf8");
  const stored = JSON.parse(before);
  assert.equal((await request("/api/auth/logout", {})).status, 200);
  assert.equal((await request("/api/invoices")).status, 401);
  await stop();
  const child = spawn(process.execPath, ["-e",
    'const s=require("./server").listen(0,"127.0.0.1",()=>process.send(s.address().port));'], {
    cwd: path.join(__dirname, ".."), stdio: ["ignore", "ignore", "ignore", "ipc"]
  });
  try {
    const [port] = await Promise.race([once(child, "message"), once(child, "exit").then(() => { throw new Error("Synthetic server did not start"); })]);
    base = `http://127.0.0.1:${port}`;
    async function signIn(email, password) {
      const login = await request("/api/auth/login", { email, password });
      assert.equal(login.status, 200);
      cookie = login.response.headers.get("set-cookie").split(";")[0];
      csrf = login.data.csrfToken;
    }
    await signIn(ownerEmail, ownerPassword);
    const invoice = (await request("/api/invoices")).data.invoices.find(invoice => invoice.id === "invoice");
    assert.equal(invoice.payments.length, stored.invoices[0].settlementEvents.length);
    assert.equal((await request("/api/staff")).data[0].finalPayableSalary, 4998.99);
    assert.equal((await request("/api/expenses?filter=all-time")).data.expenses.find(item => item.category === "Repairs").amount, 800);
    const summary = (await request("/api/staff-dashboard")).data;
    assert.equal(summary.totalSalaryExpense, 5000);
    assert.equal(summary.pendingSalaries, 4998.99);

    const security = require("../lib/security");
    const email = "finance-other@example.invalid";
    const password = `Synthetic-${randomUUID()}`;
    const other = await security.createOwner(email, password);
    await writeJsonAtomic(path.join(security.ownerDirectory(other.id), "buildings.json"), [{ id: "default-building", name: "Other synthetic owner" }]);
    await security.updateAuth(state => { state.users.find(user => user.id === other.id).storageReady = true; });
    await signIn(email, password);
    assert.deepEqual((await request("/api/invoices")).data.invoices, []);
    assert.deepEqual((await request("/api/staff")).data, []);
    assert.deepEqual((await request("/api/expenses?filter=all-time")).data.expenses, []);
    assert.equal((await request("/api/analytics")).data.monthlyRentCollected, 0);
    assert.equal((await request("/api/expenses/dashboard?filter=all-time")).data.totalExpenses, 0);
    assert.equal((await request(url, { type: "partial", amount: "1" })).status, 404);
    assert.equal((await request(`/api/invoices/invoice/payments/${partial}/reverse`, {})).status, 404);
    assert.equal((await request(`/api/staff/${stored.staff[0].id}`, {
      staffName: "Synthetic change", role: "Caretaker", phone: "0000000000",
      joiningDate: "2026-04-10", monthlySalary: "5000", advanceTaken: "0", paymentStatus: "Pending"
    }, "ignored", "PUT")).status, 404);
    assert.equal((await request(`/api/staff/${stored.staff[0].id}/payroll`, { type: "salary", amount: "1" })).status, 404);
    assert.equal((await request(`/api/expenses/${stored.expenses[0].id}`, {}, "ignored", "PUT")).status, 404);
    assert.equal(await fs.readFile(file, "utf8"), before);
  } finally {
    const exited = once(child, "exit");
    if (child.exitCode === null && child.signalCode === null) { child.kill(); await exited; }
  }
});
