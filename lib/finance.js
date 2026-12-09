const { randomUUID } = require("node:crypto");

function paise(value) {
  if (typeof value !== "string" && typeof value !== "number") return NaN;
  const match = /^(-?)(\d{1,13})(?:\.(\d{1,2}))?$/.exec(String(value).trim());
  if (!match) return NaN;
  const magnitude = BigInt(match[2]) * 100n + BigInt((match[3] || "").padEnd(2, "0"));
  const result = Number(magnitude) * (match[1] ? -1 : 1);
  return Number.isSafeInteger(result) && magnitude <= 999999999999999n ? result : NaN;
}

const rupees = (value) => value / 100;
// Historical numbers can contain binary floating-point noise. This conversion
// is for the ledger's read model only; the original record is never rewritten.
const legacy = (value) => Math.round(Number(value || 0) * 100);
const originals = new WeakMap();

function track(invoice) {
  originals.set(invoice, structuredClone(invoice));
  delete invoice.settlementEvents;
  return invoice;
}

function snapshot(invoice) {
  return originals.get(invoice) || invoice;
}

function state(invoice, through) {
  const base = snapshot(invoice);
  const rent = legacy(base.rentAmount);
  const electricity = legacy(base.finalElectricity ?? base.electricityBill);
  const initialTotal = legacy(base.finalInvoiceAmount ?? base.totalAmount ?? base.totalPayable ??
    rupees(rent + electricity + legacy(base.previousDue) + legacy(base.adjustmentAmount)));
  // A legacy custom settlement may already differ from the frozen face value.
  const total = legacy(base.totalAmount ?? base.totalPayable ?? rupees(initialTotal));
  const baseline = legacy(base.paidAmount ?? (base.paymentStatus === "Paid" ? rupees(total) : 0));
  const balances = { rent, electricity, other: total - rent - electricity };
  let paid = baseline;
  let adjustment = legacy(base.adjustmentAmount);
  let date = base.paymentDate || "";
  const events = (base.settlementEvents || []).slice(0, through);
  const reversals = new Map(events.filter(event => event.reversedPaymentId).map(event => [event.reversedPaymentId, event]));
  let unknown = baseline;
  for (const event of events) {
    paid += event.amountPaise;
    adjustment += event.adjustmentPaise;
    balances.other += event.adjustmentPaise;
    for (const [component, amount] of Object.entries(event.allocation)) {
      if (component === "unallocated") unknown += amount;
      else balances[component] -= amount;
    }
    date = event.date;
  }
  const adjustedTotal = total + adjustment - legacy(base.adjustmentAmount);
  return { base, events, reversals, balances, unknown, paid, adjustment, date, total: adjustedTotal, remaining: adjustedTotal - paid };
}

function project(invoice, through) {
  const s = state(invoice, through);
  invoice.allocationNeedsReview = s.unknown !== 0;
  if (!s.events.length) return;
  const asPayment = ({ requestKey, requestDigest, ...event }) => ({
    ...event,
    amount: rupees(event.amountPaise),
    adjustmentAmount: rupees(event.adjustmentPaise)
  });
  Object.assign(invoice, {
    totalAmount: rupees(s.total),
    totalPayable: rupees(s.total),
    adjustmentAmount: rupees(s.adjustment),
    paidAmount: rupees(s.paid),
    cashPaidAmount: rupees(s.paid - s.events.filter(event => event.nonCash).reduce((sum, event) => sum + event.amountPaise, 0)),
    remainingAmount: rupees(Math.max(s.remaining, 0)),
    paymentStatus: s.remaining <= 0 ? "Paid" : s.paid > 0 ? "Partial" : "Unpaid",
    paymentDate: s.remaining <= 0 ? s.date : "",
    payments: [...(Array.isArray(s.base.payments) ? s.base.payments : []), ...s.events.map(asPayment)].map(payment => {
      const reversal = s.reversals.get(payment?.id);
      return reversal ? { ...payment, status: "Reversed", reversedAt: reversal.date } : structuredClone(payment);
    })
  });
}

function record(invoice, input, context) {
  const s = state(invoice);
  const fail = message => { throw Object.assign(new Error(message), { financialValidation: true }); };
  const type = input.type;
  let adjustmentPaise = type === "custom" && input.adjustmentAmount !== "" && input.adjustmentAmount != null
    ? paise(input.adjustmentAmount) : 0;
  let amountPaise = 0;
  let allocation = {};
  if (type === "reverse") {
    const original = s.events.find(event => event.id === input.paymentId);
    const previous = original || (Array.isArray(s.base.payments) ? s.base.payments : []).find(event => event?.id === input.paymentId);
    if (!previous) fail("Payment transaction not found.");
    if (Boolean(previous.nonCash) !== Boolean(context.deposit)) fail("Reverse this deposit offset from the tenant's final settlement.");
    if (previous.type === "reversal" || previous.status === "Reversed" || s.reversals.has(previous.id)) fail("This transaction has already been reversed.");
    amountPaise = -(original ? original.amountPaise : legacy(previous.amount));
    adjustmentPaise = -(original ? original.adjustmentPaise : legacy(previous.adjustmentAmount));
    if (amountPaise > 0 || (amountPaise === 0 && adjustmentPaise === 0)) fail("This transaction cannot be reversed.");
    allocation = original ? Object.fromEntries(Object.entries(original.allocation).map(([key, value]) => [key, -value]))
      : { unallocated: amountPaise };
  } else {
    if (!["full", "partial", "rent", "electricity", "custom"].includes(type)) fail("Invalid payment settlement type.");
    if (!Number.isSafeInteger(adjustmentPaise)) fail("Enter an adjustment with at most two decimal places.");
    const available = s.remaining + adjustmentPaise;
    const entered = input.amount != null && input.amount !== "";
    if (type === "rent" || type === "electricity") {
      if (s.unknown !== 0) fail("Historical payments lack component allocations. Use Full or Partial Payment, or reconcile the invoice first.");
      amountPaise = s.balances[type];
      allocation = { [type]: amountPaise };
    } else if (type === "full") {
      amountPaise = available;
    } else {
      amountPaise = entered ? paise(input.amount) : 0;
    }
    if (entered && ["full", "rent", "electricity"].includes(type) && paise(input.amount) !== amountPaise) {
      fail("Entered amount does not match this settlement option. Use Partial Payment to record an exact amount.");
    }
    if (!Number.isSafeInteger(amountPaise) || amountPaise < 0 || (!amountPaise && !adjustmentPaise)) {
      fail("Enter a payment greater than zero with at most two decimal places, or a nonzero adjustment.");
    }
    if (available < 0) fail("This adjustment would reduce the balance below the amount already paid.");
    if (amountPaise > available) fail(`Payment exceeds the outstanding balance of Rs. ${rupees(available).toFixed(2)}. No payment was recorded.`);
    if (!Object.keys(allocation).length && amountPaise) {
      if (s.unknown) {
        allocation = { unallocated: amountPaise };
      } else {
        let left = amountPaise;
        for (const component of ["rent", "electricity", "other"]) {
          const balance = s.balances[component] + (component === "other" ? adjustmentPaise : 0);
          const applied = Math.min(left, Math.max(0, balance));
          if (applied) allocation[component] = applied;
          left -= applied;
        }
        if (left) fail("Invoice components do not reconcile. Review this invoice before recording payment.");
      }
    }
  }
  const remaining = s.remaining + adjustmentPaise - amountPaise;
  if (![remaining, s.paid + amountPaise, s.total + adjustmentPaise].every(Number.isSafeInteger)) {
    fail("This invoice contains an unsupported balance. Review it before recording a settlement.");
  }
  if (s.paid + amountPaise < 0 || remaining < 0) fail("This reversal would invalidate later settlements. Reverse the dependent transactions first.");
  const event = {
    id: randomUUID(), invoiceId: invoice.id, date: context.date, recordedAt: new Date().toISOString(),
    actorId: context.actorId,
    type: type === "reverse" ? "reversal" : type === "custom" && !adjustmentPaise ? "partial" : type,
    status: type !== "reverse" && remaining > 0 ? "Partial" : "Completed",
    amountPaise, adjustmentPaise, allocation,
    notes: String(input.notes ?? "").trim(),
    ...(context.deposit ? { nonCash: true, paymentMode: "Security Deposit" } :
      input.paymentMode ? { paymentMode: String(input.paymentMode).trim().slice(0, 80) } : {}),
    ...(input.amount != null && input.amount !== "" ? { enteredAmount: String(input.amount) } : {}),
    ...(type === "reverse" ? { reversedPaymentId: input.paymentId } : {}),
    ...(context.key ? { requestKey: context.key, requestDigest: context.digest } : {})
  };
  s.base.settlementEvents = [...s.events, event];
  project(invoice);
  return event;
}

function review(invoice) {
  const s = state(invoice);
  const reasons = [];
  if (s.unknown !== 0) reasons.push("unallocated historical cash");
  if (s.remaining < 0) reasons.push("historical overpayment");
  if (![s.paid, s.total, s.remaining, ...Object.values(s.balances)].every(Number.isSafeInteger)) reasons.push("unsupported amount");
  return reasons;
}

function archivedCash(invoice) {
  const base = snapshot(invoice);
  const payments = Array.isArray(base.payments) ? base.payments.filter(Boolean) : [];
  if (base.paidAmount == null && !payments.length && base.paymentStatus === "Paid") return null;
  const prior = base.paidAmount == null
    ? payments.filter(item => item.status !== "Reversed" && item.type !== "reversal" && !item.nonCash)
      .reduce((sum, item) => sum + legacy(item.amount), 0)
    : legacy(base.paidAmount);
  return prior + (base.settlementEvents || []).filter(event => !event.nonCash)
    .reduce((sum, event) => sum + event.amountPaise, 0);
}

module.exports = { paise, rupees, legacy, track, snapshot, project, record, review, archivedCash };
