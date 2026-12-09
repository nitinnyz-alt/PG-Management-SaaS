const fs = require("node:fs/promises");
const path = require("node:path");
const { createHash, randomUUID } = require("node:crypto");
const { isDeepStrictEqual } = require("node:util");
const finance = require("./finance");
const settlement = require("./tenant-settlement");
const payroll = require("./payroll");
const { writeJsonAtomic } = require("./owner-storage");

const FILES = ["tenants.json", "buildings.json", "settings.json"];
const digest = bytes => createHash("sha256").update(bytes).digest("hex");
const bucket = row => row.buildingId || "default-building";
const archived = row => row.isActive === false || /^(vacated|archived|inactive)$/i.test(row.status || "");
const collections = ["tenants", "rooms", "invoices", "staff", "expenses", "rationInventory", "roomElectricity", "sharedMeterGroups", "commonMeterEntries"];
const coerce = input => Array.isArray(input) ? { tenants: input } : input;

async function load(directory) {
  const records = {};
  for (const name of FILES) {
    const file = path.join(directory, name);
    if (!(await fs.lstat(file)).isFile()) throw new Error("Snapshot inputs must be regular files.");
    const bytes = await fs.readFile(file);
    records[name] = { bytes, value: JSON.parse(bytes), sha256: digest(bytes) };
  }
  if (!Array.isArray(coerce(records["tenants.json"].value)?.tenants)) throw new Error("Invalid tenant store.");
  return records;
}

function controls(records) {
  const data = coerce(records["tenants.json"].value);
  const rawBuildings = records["buildings.json"].value;
  const buildings = Array.isArray(rawBuildings) ? rawBuildings : rawBuildings?.buildings;
  if (!Array.isArray(buildings) || !buildings.some(row => row.id === "default-building")) throw new Error("Invalid building store.");
  const byBuilding = {};
  const cases = [];
  const seenInvoices = new Set();
  const addCase = (id, building, reason, recorded, action) => cases.push({ id, building, reason, recorded, action });
  const invoiceKeys = new Set((data.invoices || []).map(i => JSON.stringify([bucket(i), i.id])));
  const tenantKeys = new Set((data.tenants || []).flatMap(t => [t.id, t.tenantId].filter(Boolean).map(id => JSON.stringify([bucket(t), id]))));
  function paise(value) {
    const amount = finance.legacy(value);
    if (!Number.isSafeInteger(amount)) throw new Error("Unsupported amount in source control totals.");
    return BigInt(amount);
  }
  function tally(target, name, value) {
    target[name] = (BigInt(target[name] || 0) + paise(value)).toString();
  }
  for (const building of buildings) {
    if (Object.hasOwn(byBuilding, building.id)) throw new Error("Duplicate building ID.");
    Object.defineProperty(byBuilding, building.id, { enumerable: true, value: { counts: {}, paise: {} } });
  }
  for (const name of collections) {
    for (const [index, row] of (data[name] || []).entries()) {
      const building = bucket(row);
      const control = Object.hasOwn(byBuilding, building) && byBuilding[building];
      if (!control) throw new Error("Unmapped building reference.");
      const id = `${name}:${index + 1}`;
      const inc = (key, n = 1) => { control.counts[key] = (control.counts[key] || 0) + n; };
      const money = (key, value) => tally(control.paise, key, value);
      inc(name);
      if (name === "rooms") inc("recordedBedCapacity", Number(row.totalBedCapacity ?? row.bedCapacity ?? 0));
      if (name === "tenants") {
        inc(archived(row) ? "archivedTenants" : "activeTenants");
        money("recordedDeposit", row.securityDeposit);
        if (archived(row)) {
          const summary = settlement.summarize(row, []);
          if (summary.pendingRefund == null) inc("unknownRefundBalance");
          else money("knownPendingRefund", summary.pendingRefund);
          if (summary.historyPending) addCase(id, building, "Historical deposit needs verification",
            { recordedDeposit: row.securityDeposit ?? null, settlements: row.settlementHistory || [] },
            "Check original receipt, refund, deduction and offset evidence; keep the hold until verified.");
        }
        if (!(row.moveInDate || row.joiningDate)) addCase(id + ":date", building, "Move-in date not recorded", {}, "Confirm from evidence or leave blank.");
        for (const field of ["documents", "documentPath", "idProofFile", "agreementFile", "profilePhoto", "profileImage", "photo"]) {
          if (!row[field]) continue;
          const inline = typeof row[field] === "string" && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(row[field]);
          inc(inline ? "inlineAttachmentReferences" : "externalOrUnsupportedReferences");
          addCase(id + ":" + field, building, inline ? "Inline attachment requires content validation" : "Attachment requires approved private mapping",
            { field, recordedTenantId: row.id ?? null }, "Verify availability, tenant ownership and checksum; do not resolve external paths automatically.");
        }
      }
      if (name === "invoices") {
        const key = JSON.stringify([building, row.tenantId, row.billingMonth]);
        if (!tenantKeys.has(JSON.stringify([building, row.tenantId]))) throw new Error("Orphan or cross-building invoice.");
        if (row.billingMonth && seenInvoices.has(key)) throw new Error("Duplicate recurring invoice.");
        if (row.billingMonth) seenInvoices.add(key);
        for (const field of ["rentAmount", "electricityBill", "previousDue", "totalAmount", "paidAmount", "remainingAmount"]) money(field, row[field]);
        if (row.remainingAmount == null) inc("unknownInvoiceBalance");
        const paymentIds = new Set();
        for (const [paymentIndex, payment] of (row.payments || []).entries()) {
          if (!payment || (payment.id && paymentIds.has(payment.id))) throw new Error("Invalid or duplicate payment record.");
          if (payment.id) paymentIds.add(payment.id);
          if (payment.invoiceId && !invoiceKeys.has(JSON.stringify([building, payment.invoiceId]))) throw new Error("Broken payment invoice reference.");
          inc("legacyPayments");
          money("legacyPaymentRows", payment.amount);
          if (!payment.paymentMode || !payment.date) addCase(id + ":payment:" + (paymentIndex + 1), building, "Payment date or mode not recorded",
            { date: payment.date || null, mode: payment.paymentMode || null }, "Confirm from evidence or leave unknown.");
        }
        for (const event of row.settlementEvents || []) {
          if (!event.id || paymentIds.has(event.id) || !Number.isSafeInteger(event.amountPaise)) throw new Error("Invalid settlement event.");
          paymentIds.add(event.id);
          inc("invoiceEvents");
          control.paise.invoiceEventNet = (BigInt(control.paise.invoiceEventNet || 0) + BigInt(event.amountPaise)).toString();
        }
        const flags = finance.review(row);
        if (flags.length) addCase(id, building, flags.join("; "), { paidAmount: row.paidAmount ?? null, remainingAmount: row.remainingAmount ?? null },
          "Confirm from payment evidence before allocating; never infer a component split.");
      }
      if (["roomElectricity", "sharedMeterGroups", "commonMeterEntries"].includes(name)) {
        money("electricityReadingBills", row.totalBill);
        if (!Array.isArray(row.allocations)) addCase(id, building, "Saved participant allocations missing",
          { month: row.month || null, room: row.room || null, totalBill: row.totalBill ?? null },
          "Review period occupancy and existing invoice charges; do not split using current occupants.");
      }
      if (name === "expenses") {
        money("expenseRows", row.amount);
        if (!row.deleted && row.category === "Staff Salary" && payroll.isAccrualExpense(row)) addCase(id, building, "Unlinked salary expense",
          { date: row.date || null, amount: row.amount ?? null }, "Confirm whether this duplicates a payroll disbursement before linking.");
      }
      if (name === "staff") {
        money("grossStaffSalary", row.monthlySalary);
        if (payroll.legacyUnlinked([row]) || (!row.payroll && (Number(row.advanceTaken) > 0 || (row.paymentStatus || row.salaryStatus) === "Paid"))) {
          addCase(id, building, "Salary disbursement evidence missing or unlinked",
            { advance: row.advanceTaken ?? null, status: row.paymentStatus || row.salaryStatus || null },
            "Confirm actual disbursement and any existing expense; do not backfill automatically.");
        }
      }
    }
  }
  return { buildings: buildings.length, byBuilding, cases };
}

async function snapshot(directory, records) {
  await fs.mkdir(directory, { mode: 0o700 });
  for (const name of FILES) {
    const file = await fs.open(path.join(directory, name), "wx", 0o600);
    try { await file.writeFile(records[name].bytes); await file.sync(); } finally { await file.close(); }
  }
  const copied = await load(directory);
  for (const name of FILES) if (copied[name].sha256 !== records[name].sha256) throw new Error("Backup checksum mismatch.");
  return copied;
}

function within(parent, child) {
  const relative = path.relative(parent, child);
  return relative === "" || (!relative.startsWith(".." + path.sep) && relative !== ".." && !path.isAbsolute(relative));
}

async function rehearse(sourceDirectory, privateRoot) {
  const source = await fs.realpath(sourceDirectory);
  const root = await fs.realpath(privateRoot);
  const repository = await fs.realpath(path.join(__dirname, ".."));
  if (within(repository, root) || within(root, source) || within(source, root)) throw new Error("Use a separate private rehearsal directory outside the repository.");
  const applicationStore = process.env.PG_PRIVATE_DIR || path.join(process.env.LOCALAPPDATA || require("node:os").homedir(), "PGManagement", "private");
  const canonicalApplicationStore = await fs.realpath(applicationStore).catch(error => {
    if (error.code === "ENOENT") return path.resolve(applicationStore);
    throw error;
  });
  if (within(canonicalApplicationStore, root) || within(root, canonicalApplicationStore)) throw new Error("Rehearsal must not use the live owner store.");
  if ((await fs.readdir(root)).length) throw new Error("Refusing to overwrite an existing rehearsal.");
  const originals = await load(source);
  const baseline = controls(originals);
  const backup = await snapshot(path.join(root, "backup"), originals);
  const restored = await snapshot(path.join(root, "restore-drill"), backup);
  const ownerId = randomUUID();
  const owners = path.join(root, "owners");
  await fs.mkdir(owners, { mode: 0o700 });
  const staged = await snapshot(path.join(owners, ownerId), restored);
  const after = controls(staged);
  if (!isDeepStrictEqual(baseline, after)) throw new Error("Staged controls differ from the source.");
  const current = await load(source);
  if (FILES.some(name => current[name].sha256 !== originals[name].sha256)) throw new Error("Source changed during rehearsal.");
  const manifest = { createdAt: new Date().toISOString(), stagingOwnerId: ownerId, activated: false, restoreVerified: true,
    files: FILES.map(name => ({ name, bytes: originals[name].bytes.length, sha256: originals[name].sha256 })),
    buildings: baseline.buildings, controls: baseline.byBuilding, caseCount: baseline.cases.length };
  await writeJsonAtomic(path.join(root, "review.json"), { cases: baseline.cases, events: [] });
  await writeJsonAtomic(path.join(root, "manifest.json"), manifest);
  return manifest;
}

module.exports = { rehearse, controls };
