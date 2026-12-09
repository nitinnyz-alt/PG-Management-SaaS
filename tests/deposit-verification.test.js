const test = require("node:test");
const assert = require("node:assert/strict");
const ledger = require("../lib/tenant-settlement");

function legacy() {
  return { vacateDate: "2026-01-01", securityDeposit: 10000,
    settlementHistory: [{ refundAmount: 10000, refundDate: "2026-01-01", refundMode: "Cash" }] };
}
function post(tenant, payload, key = payload.type) {
  return ledger.post(tenant, [], { reason: "Synthetic evidence checked", ...payload },
    { actorId: "synthetic-owner", today: "2026-01-02", key, fingerprint: JSON.stringify(payload) });
}
function verify(tenant, outcome, amount, extra = {}) {
  return post(tenant, { type: "verify-history", outcome, amount, reviewed: true, ...extra }, "verify-" + outcome);
}
for (const [outcome, amount, expected] of [["full", "10000", 0], ["partial", "4000", 6000], ["unpaid", "0", 10000]]) {
  test(`historical refund: ${outcome}`, () => {
    const tenant = legacy();
    const original = structuredClone(tenant.settlementHistory);
    post(tenant, { type: "receipt", amount: "10000" });
    assert.equal(ledger.summarize(tenant, []).pendingRefund, null);
    for (const type of ["refund", "deduction", "offset", "complete"]) {
      assert.throws(() => post(tenant, { type, amount: "1" }), /Historical settlement verification/);
    }
    assert.equal(verify(tenant, outcome, amount), true);
    assert.equal(verify(tenant, outcome, amount), false);
    assert.throws(() => post(tenant, { type: "verify-history", outcome, amount, reviewed: true }, "different-key"), /already verified/);
    assert.equal(ledger.summarize(JSON.parse(JSON.stringify(tenant)), []).pendingRefund, expected);
    assert.throws(() => post(tenant, { type: "refund", amount: String(expected + 0.01) }), /refundable funds/);
    assert.deepEqual(tenant.settlementHistory, original);
  });
}
test("unknown history remains blocked and recorded offsets must already be in invoice balances", () => {
  const tenant = legacy();
  post(tenant, { type: "receipt", amount: "10000" });
  verify(tenant, "unknown", "0");
  assert.equal(ledger.summarize(tenant, []).pendingRefund, null);
  assert.throws(() => post(tenant, { type: "refund", amount: "1" }), /verification/);
  assert.throws(() => verify(tenant, "partial", "4000", { historicalOffset: "500" }), /already reflected/);
  verify(tenant, "partial", "4000", { historicalOffset: "500", historicalDeduction: "500", offsetAlreadyRecorded: true });
  assert.equal(ledger.summarize(tenant, []).pendingRefund, 5000);
});
