const { legacy, rupees } = require("./finance");
const { randomUUID } = require("node:crypto");

function summarize(staff, month) {
  let gross = 0, advance = 0, final = 0, liable = 0, unresolved = 0, review = 0;
  for (const member of staff) {
    if (member.joiningDate && member.joiningDate.slice(0, 7) > month) continue;
    const salary = legacy(member.monthlySalary);
    const payroll = member.payroll?.[month];
    const ambiguous = !payroll && (legacy(member.advanceTaken) !== 0 || (member.paymentStatus || member.salaryStatus) === "Paid");
    gross += payroll?.grossPaise ?? salary;
    if (ambiguous) {
      unresolved += salary;
      review++;
      continue;
    }
    const paid = totals(payroll);
    advance += paid.advance;
    final += paid.salary;
    liable += (payroll?.grossPaise ?? salary) - paid.advance - paid.salary;
  }
  return {
    totalSalaryExpense: rupees(gross), confirmedAdvances: rupees(advance),
    totalSalaryPayments: rupees(advance + final), pendingSalaries: rupees(liable),
    outstandingSalaryLiability: rupees(liable), unresolvedSalaryGross: rupees(unresolved),
    salaryRecordsNeedingReview: review
  };
}

function confirm(existing, fields, input, month) {
  if (input.confirmPayroll !== true) return existing?.payroll;
  const grossPaise = legacy(fields.monthlySalary);
  const advancePaise = legacy(fields.advanceTaken);
  const finalPaise = fields.paymentStatus === "Paid" ? grossPaise - advancePaise : 0;
  if (finalPaise && !fields.paymentDate) throw new Error("Enter the date the final salary was actually paid.");
  if (advancePaise && !input.advancePaymentDate) throw new Error("Enter the date the advance was actually paid.");
  const valid = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    value >= month + "-01" && value.slice(0, 7) === month &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value &&
    value <= input.today;
  if ((advancePaise && !valid(input.advancePaymentDate)) || (finalPaise && !valid(fields.paymentDate))) {
    throw new Error("Enter an actual payment date in the current payroll month.");
  }
  const entry = { month, grossPaise, advancePaise, finalPaise,
    advanceDate: advancePaise ? input.advancePaymentDate : "", finalDate: finalPaise ? fields.paymentDate : "" };
  const old = existing?.payroll?.[month];
  if (old?.events?.length) {
    const paid = totals(old);
    if (old.grossPaise === grossPaise && paid.advance === advancePaise && paid.salary === finalPaise &&
        old.advanceDate === entry.advanceDate && old.finalDate === entry.finalDate &&
        old.events.every(event => event.key.startsWith("confirmation:"))) return existing.payroll;
    throw new Error("Use the payroll payment actions to record additional payments.");
  }
  if (old) {
    if (old.grossPaise !== grossPaise ||
      (old.advancePaise && (old.advancePaise !== advancePaise || old.advanceDate !== entry.advanceDate)) ||
      (old.finalPaise && (old.finalPaise !== finalPaise || old.finalDate !== entry.finalDate || old.advancePaise !== advancePaise))) {
      throw new Error("Confirmed payroll cannot be rewritten. Review the payroll record before changing it.");
    }
  }
  return { ...existing?.payroll, [month]: entry };
}

function totals(entry) {
  const result = { advance: entry?.advancePaise || 0, salary: entry?.finalPaise || 0 };
  for (const event of entry?.events || []) result[event.type] += event.amountPaise;
  return result;
}

function append(data, member, entry, input, context) {
  const previous = (entry.events || []).find(event => event.key === context.key);
  if (previous) {
    if (previous.fingerprint !== context.fingerprint) throw new Error("Payroll request ID already used.");
    return previous;
  }
  const original = input.reverseId && (entry.events || []).find(event => event.id === input.reverseId);
  if (input.reverseId && (!original || original.amountPaise <= 0 ||
      entry.events.some(event => event.reverseId === original.id))) throw new Error("This payroll payment cannot be reversed.");
  if (!original && !["advance", "salary"].includes(input.type)) throw new Error("Select a payroll payment type.");
  const amountPaise = original ? -original.amountPaise : require("./finance").paise(input.amount);
  const paid = totals(entry);
  if (!original && (!Number.isSafeInteger(amountPaise) || amountPaise <= 0 ||
      amountPaise > entry.grossPaise - paid.advance - paid.salary)) throw new Error("Enter an exact positive payment no higher than outstanding salary.");
  const event = {
    id: randomUUID(), type: original?.type || input.type, amountPaise,
    date: original ? context.today : input.date, mode: original?.mode || String(input.mode || "").trim(),
    key: context.key, fingerprint: context.fingerprint, reverseId: original?.id || null,
    createdAt: new Date().toISOString(), ownerId: context.ownerId
  };
  entry.events = [...(entry.events || []), event];
  const expense = {
    id: event.id, payrollRecordId: `${member.id}:${entry.month}`, staffId: member.id,
    staffName: member.staffName, buildingId: member.buildingId, ownerId: context.ownerId, salaryMonth: entry.month,
    date: event.date, amount: rupees(amountPaise), amountPaise, paymentMode: event.mode,
    paymentType: event.type === "advance" ? "Advance" : "Salary Payment", createdAt: event.createdAt,
    category: "Staff Salary", title: `${original ? "Payroll reversal" : "Payroll"}: ${member.staffName}`,
    transactionStatus: original ? "Reversal" : "Posted", reversalOf: event.reverseId
  };
  if (original) data.expenses.find(item => item.id === original.id).transactionStatus = "Reversed";
  data.expenses.push(expense);
  return event;
}

const isCash = expense => !expense.linkedPayrollExpenseId;
const isAccrualExpense = expense => isCash(expense) && !expense.payrollRecordId;
const legacyUnlinked = (staff, inRange = () => true) => staff.reduce((count, member) =>
  count + Object.values(member.payroll || {}).reduce((total, period) =>
    total + Number(Boolean(period.advancePaise && inRange(period.advanceDate))) +
      Number(Boolean(period.finalPaise && inRange(period.finalDate))), 0), 0);

module.exports = { summarize, confirm, append, isCash, isAccrualExpense, legacyUnlinked };
