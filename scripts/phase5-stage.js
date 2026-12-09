const path = require("node:path");
const { rehearse } = require("../lib/staging-migration");

async function main() {
  const root = process.argv[2];
  if (!root) throw new Error("Usage: node scripts/phase5-stage.js PRIVATE_EMPTY_DIRECTORY");
  const result = await rehearse(path.join(__dirname, "..", "data"), root);
  console.log(JSON.stringify({ filesVerified: result.files.length, buildings: result.buildings,
    reviewCases: result.caseCount, restoreVerified: result.restoreVerified, activated: result.activated }));
}

main().catch(error => {
  console.error("Rehearsal stopped:", error.code || error.message);
  process.exitCode = 1;
});
