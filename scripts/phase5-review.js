const readline = require("node:readline/promises");
const { review, recordDecision } = require("../lib/staging-review");

async function main() {
  const [directory, caseId, action] = process.argv.slice(2);
  if (!directory) throw new Error("Usage: node scripts/phase5-review.js PRIVATE_DIRECTORY [CASE_ID [confirm|correct|defer]]");
  const { data } = await review(directory);
  if (!caseId) {
    console.table(data.cases.map(({ id, building, reason }) => ({ id, building, reason })));
    return;
  }
  const entry = data.cases.find(item => item.id === caseId);
  if (!entry) throw new Error("Unknown review case.");
  if (!action) {
    console.log(JSON.stringify({ ...entry, decisions: data.events.filter(event => event.caseId === caseId) }, null, 2));
    return;
  }
  if (!process.stdin.isTTY) throw new Error("Review decisions require a private interactive terminal.");
  const terminal = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    const note = await terminal.question("Review note or evidence reference (not a document or credential): ");
    await recordDecision(directory, caseId, action, note);
    console.log("Decision recorded in the private audit log; no financial record was changed.");
  } finally { terminal.close(); }
}

main().catch(error => {
  console.error("Review stopped:", error.code || error.message);
  process.exitCode = 1;
});
