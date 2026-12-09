const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { writeJsonAtomic } = require("./owner-storage");

async function review(directory) {
  const root = await fs.realpath(directory);
  for (const name of ["manifest.json", "review.json"]) {
    if (!(await fs.lstat(path.join(root, name))).isFile()) throw new Error("Invalid private rehearsal directory.");
  }
  const manifest = JSON.parse(await fs.readFile(path.join(root, "manifest.json"), "utf8"));
  if (manifest.activated !== false || manifest.restoreVerified !== true) throw new Error("Not a verified, inactive rehearsal.");
  return { root, data: JSON.parse(await fs.readFile(path.join(root, "review.json"), "utf8")) };
}

async function recordDecision(directory, caseId, action, note) {
  if (!["confirm", "correct", "defer"].includes(action) || typeof note !== "string" || !note.trim() || note.length > 1500) {
    throw new Error("Choose confirm, correct or defer and enter a review note.");
  }
  const { root } = await review(directory);
  const lockPath = path.join(root, ".review-lock");
  const lock = await fs.open(lockPath, "wx", 0o600);
  try {
    const { data } = await review(root);
    if (!data.cases.some(item => item.id === caseId)) throw new Error("Unknown review case.");
    const previous = data.events.filter(event => event.caseId === caseId).at(-1);
    if (previous?.action === action && previous.note === note.trim()) return previous.id;
    const event = { id: randomUUID(), caseId, action, note: note.trim(), recordedAt: new Date().toISOString(),
      actor: "local-operator", applied: false, supersedes: previous?.id || null };
    data.events.push(event);
    await writeJsonAtomic(path.join(root, "review.json"), data);
    return event.id;
  } finally {
    await lock.close();
    await fs.unlink(lockPath);
  }
}

module.exports = { review, recordDecision };
