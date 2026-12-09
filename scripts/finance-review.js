// Read-only reconciliation inventory. Run privately; never use the output as a migration.
const fs = require("node:fs/promises");
const path = require("node:path");
const security = require("../lib/security");
const finance = require("../lib/finance");

async function main() {
  const ownerId = process.argv[2];
  if (!ownerId) throw new Error("Usage: node scripts/finance-review.js OWNER_ID");
  const data = JSON.parse(await fs.readFile(path.join(security.ownerDirectory(ownerId), "tenants.json"), "utf8"));
  const invoices = Array.isArray(data) ? [] : data.invoices || [];
  const review = invoices.map(invoice => ({ invoiceId: invoice.id, reasons: finance.review(invoice) }))
    .filter(row => row.reasons.length);
  process.stdout.write(JSON.stringify({ scanned: invoices.length, needsReview: review.length, invoices: review }, null, 2) + "\n");
}

main().catch(() => {
  console.error("Could not review the private store. Usage: node scripts/finance-review.js OWNER_ID");
  process.exitCode = 1;
});
