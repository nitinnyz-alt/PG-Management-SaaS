const test = require("node:test");
const assert = require("node:assert/strict");
const payroll = require("../lib/payroll");

const month = "2026-12";
const pending = { monthlySalary: 15000, advanceTaken: 3000, paymentStatus: "Pending" };
const confirm = { confirmPayroll: true, advancePaymentDate: "2026-12-01", today: "2026-12-03" };

test("salary without a disbursement is a liability and not a cash expense", () => {
  const member = { ...pending, advanceTaken: 0 };
  const summary = payroll.summarize([member], month);
  assert.equal(summary.totalSalaryExpense, 15000);
  assert.equal(summary.totalSalaryPayments, 0);
  assert.equal(summary.pendingSalaries, 15000);
  assert.equal(member.payroll, undefined);
});

test("legacy advance and Paid flag are not evidence of cash or exact liability", () => {
  const totals = payroll.summarize([pending, { monthlySalary: 5000, paymentStatus: "Paid" }], month);
  assert.equal(totals.totalSalaryExpense, 20000);
  assert.equal(totals.totalSalaryPayments, 0);
  assert.equal(totals.outstandingSalaryLiability, 0);
  assert.equal(totals.unresolvedSalaryGross, 20000);
  assert.equal(totals.salaryRecordsNeedingReview, 2);
});

test("gross expense is unchanged by a confirmed advance and final payout", () => {
  const member = { ...pending, payroll: payroll.confirm(null, pending, confirm, month) };
  assert.deepEqual(payroll.summarize([member], month), {
    totalSalaryExpense: 15000, confirmedAdvances: 3000, totalSalaryPayments: 3000,
    pendingSalaries: 12000, outstandingSalaryLiability: 12000, unresolvedSalaryGross: 0, salaryRecordsNeedingReview: 0
  });
  member.payroll = payroll.confirm(member, { ...pending, paymentStatus: "Paid", paymentDate: "2026-12-03" }, confirm, month);
  const settled = payroll.summarize([member], month);
  assert.equal(settled.totalSalaryExpense, 15000);
  assert.equal(settled.totalSalaryPayments, 15000);
  assert.equal(settled.pendingSalaries, 0);
  assert.throws(() => payroll.confirm(member, pending, confirm, month), /cannot be rewritten/);
  assert.throws(() => payroll.confirm(null, pending, { ...confirm, advancePaymentDate: "2026-12-31" }, month), /actual payment date/);
});
