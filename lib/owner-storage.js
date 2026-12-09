const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID, createHash } = require("node:crypto");

const tails = new Map();

function serializeOwnerRequests(req, res, next) {
  const owner = req.owner.id;
  const prior = tails.get(owner) || Promise.resolve();
  let release;
  const done = new Promise(resolve => { release = resolve; });
  tails.set(owner, done);
  prior.then(() => {
    const finish = () => {
      if (tails.get(owner) === done) tails.delete(owner);
      release();
    };
    if (res.destroyed) return finish();
    // A disconnected client can retry with its original idempotency key.
    // Release only when the route actually ends its response, not on close.
    const end = res.end;
    res.end = function (...args) {
      try { return end.apply(this, args); } finally { finish(); }
    };
    next();
  }).catch(next);
}

async function replace(file, bytes) {
  const directory = path.dirname(file);
  await fs.mkdir(directory, { recursive: true });
  const temporary = path.join(directory, `.${path.basename(file)}-${randomUUID()}.tmp`);
  try {
    const handle = await fs.open(temporary, "wx", 0o600);
    try {
      await handle.writeFile(bytes);
      await handle.sync();
    } finally {
      await handle.close();
    }
    await fs.rename(temporary, file);
    if (process.platform !== "win32") {
      const parent = await fs.open(directory, "r");
      try { await parent.sync(); } finally { await parent.close(); }
    }
  } finally {
    await fs.unlink(temporary).catch(error => {
      if (error.code !== "ENOENT") throw error;
    });
  }
}

async function writeJsonAtomic(file, data) {
  const next = JSON.stringify(data, null, 2);
  let previous;
  try {
    previous = await fs.readFile(file);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (previous) {
    JSON.parse(previous.toString("utf8"));
    const recovery = `${file}.previous`;
    await replace(recovery, previous);
    const digest = bytes => createHash("sha256").update(bytes).digest("hex");
    if (digest(await fs.readFile(recovery)) !== digest(previous)) throw new Error("Recovery copy verification failed.");
  }
  await replace(file, next);
}

module.exports = { serializeOwnerRequests, writeJsonAtomic };
