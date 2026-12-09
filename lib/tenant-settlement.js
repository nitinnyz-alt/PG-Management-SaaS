const { randomUUID } = require("node:crypto");
const finance = require("./finance");

function historicalDeposit(tenant) {
  const records = (tenant.settlementHistory || []).filter(item => !Array.isArray(item.invoiceIds));
  const fields = [tenant, tenant.exitDetails, ...records].filter(Boolean);
  return records.length > 0 || fields.some(item =>
    Boolean(item.refundDate || item.refundMode) ||
    [item.refundAmount, item.depositRefundAmount, item.securityDepositDeduction, item.securityDepositOffset].some(value => finance.legacy(value) !== 0)
  ) || (!(tenant.settlementHistory || []).some(item => Array.isArray(item.invoiceIds)) && finance.legacy(tenant.securityDeposit) > 0);
}

function summarize(tenant, invoices) {
  const ledger = tenant.exitLedger || [];
  const reversed = new Set(ledger.filter(event => event.reverseId).map(event => event.reverseId));
  const active = ledger.filter(event => !event.reverseId && !reversed.has(event.id));
  const total = type => active.filter(event => event.type === type).reduce((sum, event) => sum + event.amountPaise, 0);
  const historical = historicalDeposit(tenant);
  const verification = active.filter(event => event.type === "verify-history").at(-1);
  const historyPending = historical && (!verification || verification.outcome === "unknown");
  const depositVerified = active.some(event => event.type === "receipt") ||
    (tenant.securityDeposit !== undefined && tenant.securityDeposit !== null && tenant.securityDeposit !== "" && finance.paise(tenant.securityDeposit) === 0);
  const received = total("receipt");
  const deductions = total("deduction") + (verification?.historicalDeductionPaise || 0);
  const refunded = total("refund") + (verification?.amountPaise || 0);
  const offsets = total("offset") + (verification?.historicalOffsetPaise || 0);
  const pending = received - deductions - refunded - offsets;
  const sum = select => finance.rupees(invoices.reduce((acc, invoice) => acc + finance.legacy(select(invoice)), 0));
  const outstanding = sum(invoice => invoice.remainingAmount);
  let completion = ledger.at(-1)?.type === "complete" ? ledger.at(-1) : null;
  if (completion && invoices.some(invoice => (finance.snapshot(invoice).settlementEvents || [])
    .some(event => event.recordedAt > completion.recordedAt))) completion = null;
  const cash = invoices.map(finance.archivedCash);
  return {
    outstanding, rentCharged: sum(invoice => invoice.rentAmount), electricityCharged: sum(invoice => invoice.electricityBill),
    otherCharges: sum(invoice => invoice.otherCharges ?? invoice.previousDue),
    actualPayments: cash.includes(null) ? null : finance.rupees(cash.reduce((acc, amount) => acc + amount, 0)),
    received: depositVerified ? finance.rupees(received) : null, deductions: finance.rupees(deductions),
    refunded: historyPending ? null : finance.rupees(refunded), pendingRefund: depositVerified && !historyPending ? finance.rupees(pending) : null,
    historical, historyPending,
    offsets: finance.rupees(offsets), depositVerified, completionDate: completion && outstanding === 0 && pending === 0 ? completion.date : null,
    status: historyPending ? "Historical settlement verification required" : !depositVerified ? "Deposit review required" : outstanding > 0 || pending > 0 ? "Pending" : completion ? "Settled" : "Ready to complete",
    events: ledger.map(({ key, fingerprint, ...event }) => ({ ...event, reversed: reversed.has(event.id) }))
  };
}

function validDate(date) {
  return typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString().slice(0, 10) === date;
}

function post(tenant, invoices, input, context) {
  const ledger = tenant.exitLedger || [];
  const fail = message => { throw Object.assign(new Error(message), { financialValidation: true }); };
  const existing = ledger.find(event => event.key === context.key);
  if (existing) {
    if (existing.fingerprint !== context.fingerprint) fail("This request ID was already used for another settlement.");
    return false;
  }
  const balances = summarize(tenant, invoices);
  const type = input.type;
  if (balances.historyPending && ["refund", "deduction", "offset", "complete"].includes(type)) {
    fail("Historical settlement verification is required before using this deposit balance.");
  }
  const reason = typeof input.reason === "string" ? input.reason.trim() : "";
  if (!reason || reason.length > 1000) fail("Enter a reason for this settlement action.");
  const date = input.date || context.today;
  if (!validDate(date) || date > context.today || (["refund", "offset", "deduction", "complete", "reverse"].includes(type) && tenant.vacateDate && date < tenant.vacateDate)) fail("Enter a valid settlement date.");
  let amountPaise = 0;
  let invoiceId, invoicePaymentId, reverseId;
  let verification;
  if (type === "verify-history") {
    if (!balances.historyPending) fail("Historical settlement is already verified or not applicable.");
    const outcome = input.outcome;
    if (!["unpaid", "partial", "full", "unknown"].includes(outcome)) fail("Select a historical refund outcome.");
    amountPaise = finance.paise(input.amount || 0);
    const historicalDeductionPaise = finance.paise(input.historicalDeduction || 0);
    const historicalOffsetPaise = finance.paise(input.historicalOffset || 0);
    const total = amountPaise + historicalDeductionPaise + historicalOffsetPaise;
    const existingReview = ledger.filter(event => event.type === "verify-history").at(-1);
    if (existingReview?.outcome === "unknown" && outcome === "unknown") fail("This settlement is already marked for further review.");
    if (![amountPaise, historicalDeductionPaise, historicalOffsetPaise, total].every(value => Number.isSafeInteger(value) && value >= 0) ||
        (["unpaid", "unknown"].includes(outcome) && amountPaise) || (outcome === "unknown" && total)) fail("Enter valid historical amounts for the selected outcome.");
    if (outcome !== "unknown") {
      if (!balances.depositVerified || input.reviewed !== true) fail("Verify the deposit received and explicitly confirm you reviewed prior refunds, deductions and offsets.");
      const received = finance.legacy(balances.received);
      if (total > received || (outcome === "partial" && (!amountPaise || total >= received)) ||
          (outcome === "full" && (!amountPaise || total !== received))) fail("Historical amounts do not reconcile to the verified deposit.");
      const reversed = new Set(ledger.filter(event => event.reverseId).map(event => event.reverseId));
      const consumed = ledger.filter(event => !reversed.has(event.id) && ["refund", "deduction", "offset"].includes(event.type))
        .reduce((sum, event) => sum + event.amountPaise, 0);
      if (total + consumed > received) fail("Existing deposit entries and the historical amounts exceed funds received. Review those entries before verification.");
      if (historicalOffsetPaise && input.offsetAlreadyRecorded !== true) fail("Confirm historical offsets are already reflected in invoice balances.");
    }
    if (input.historicalDate && (!validDate(input.historicalDate) || input.historicalDate > context.today)) fail("Enter a valid historical payment date or leave it blank.");
    verification = { outcome, historicalDeductionPaise, historicalOffsetPaise,
      historicalDate: input.historicalDate || null, evidence: String(input.evidence || "").trim().slice(0, 1000) };
  } else if (type === "complete") {
    if (!balances.depositVerified || balances.outstanding || balances.pendingRefund || balances.completionDate) fail("Settle dues and refunds before completing this settlement.");
  } else if (type === "reverse") {
    const original = ledger.find(event => event.id === input.reverseId);
    if (!original || original.reverseId || ledger.some(event => event.reverseId === original.id) || original.date > date) fail("This settlement event cannot be reversed.");
    if (original.type === "verify-history") fail("Historical verification requires a reviewed correction; it cannot be reversed here.");
    if (balances.historical && !balances.historyPending && original.type === "receipt") fail("A deposit used in historical verification cannot be reversed here.");
    if (original.type === "receipt" && original.amountPaise > finance.legacy(balances.pendingRefund)) fail("Reverse dependent refunds, deductions or offsets first.");
    amountPaise = -original.amountPaise;
    reverseId = original.id;
    if (original.invoicePaymentId) {
      const invoice = invoices.find(item => item.id === original.invoiceId);
      if (!invoice) fail("Linked invoice not found.");
      invoiceId = invoice.id;
      invoicePaymentId = finance.record(invoice, { type: "reverse", paymentId: original.invoicePaymentId, notes: reason },
        { actorId: context.actorId, date, deposit: true }).id;
    }
  } else {
    if (!["receipt", "refund", "deduction", "offset"].includes(type)) fail("Invalid settlement action.");
    if (type === "receipt" && balances.historical && ledger.some(event => event.type === "receipt" &&
      !ledger.some(item => item.reverseId === event.id))) fail("The historical deposit received has already been verified.");
    amountPaise = finance.paise(input.amount);
    if (!Number.isSafeInteger(amountPaise) || amountPaise < 0 || (amountPaise === 0 && type !== "receipt")) fail("Enter a valid exact amount.");
    if (type !== "receipt" && (!balances.depositVerified || amountPaise > finance.legacy(balances.pendingRefund))) fail("Amount exceeds verified refundable funds.");
    if (type === "offset") {
      if (input.approved !== true) fail("Explicitly approve the deposit offset.");
      const invoice = invoices.find(item => item.id === input.invoiceId);
      if (!invoice) fail("Select an outstanding invoice for this tenant.");
      invoiceId = invoice.id;
      invoicePaymentId = finance.record(invoice, { type: "partial", amount: input.amount, notes: reason },
        { actorId: context.actorId, date, deposit: true }).id;
    }
  }
  tenant.exitLedger = [...ledger, {
    id: randomUUID(), type, amountPaise, date, reason, mode: String(input.mode || "").trim().slice(0, 80),
    actorId: context.actorId, recordedAt: new Date().toISOString(), key: context.key, fingerprint: context.fingerprint,
    ...verification, ...(invoiceId ? { invoiceId, invoicePaymentId } : {}), ...(reverseId ? { reverseId } : {})
  }];
  return true;
}

module.exports = { summarize, post, validDate };
