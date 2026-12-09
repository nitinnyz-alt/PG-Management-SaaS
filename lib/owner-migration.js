const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const security = require('./security');

async function migrateOwner(ownerId, sourceDirectory, apply = false) {
  const state = await security.readAuth();
  const owner = state.users.find(user => user.id === ownerId && user.active && user.role === 'owner');
  if (!owner) throw new Error('Owner not found.');
  if (owner.storageReady) throw new Error('Owner storage is already active; refusing to replace it.');
  const source = path.resolve(sourceDirectory);
  const destination = security.ownerDirectory(ownerId);
  const names = ['tenants.json', 'buildings.json', 'settings.json'];
  const records = [];
  for (const name of names) {
    const buffer = await fs.readFile(path.join(source, name));
    const parsed = JSON.parse(buffer.toString('utf8'));
    if (name === 'tenants.json' && (!parsed || (!Array.isArray(parsed) && !Array.isArray(parsed.tenants)))) throw new Error('Invalid legacy tenant data.');
    if (name === 'buildings.json') {
      const list = Array.isArray(parsed) ? parsed : parsed.buildings;
      if (!Array.isArray(list) || !list.some(building => building.id === 'default-building')) throw new Error('Buildings must contain the existing default building.');
    }
    function checkAttachments(value, key = '') {
      if (/^(documents|documentPath|profilePhoto|profileImage|photo|idProofFile|agreementFile)$/i.test(key) && value) {
        if (typeof value !== 'string' || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value)) {
          throw new Error('External document/photo references need a reviewed private-file mapping before migration.');
        }
      }
      if (value && typeof value === 'object') for (const [childKey, child] of Object.entries(value)) checkAttachments(child, childKey);
    }
    checkAttachments(parsed);
    records.push({ name, buffer, sha256: crypto.createHash('sha256').update(buffer).digest('hex') });
  }
  const result = { ownerId, source, destination, applied: false, files: records.map(({ name, sha256 }) => ({ name, sha256 })) };
  if (!apply) return result;
  // Never merge into an existing owner store or overwrite any original source file.
  await fs.mkdir(path.dirname(destination), { recursive: true, mode: 0o700 });
  await fs.mkdir(destination, { mode: 0o700 });
  for (const record of records) {
    await fs.writeFile(path.join(destination, record.name), record.buffer, { flag: 'wx', mode: 0o600 });
    const copied = await fs.readFile(path.join(destination, record.name));
    if (!copied.equals(record.buffer)) throw new Error('Copy verification failed; owner remains inactive.');
  }
  await fs.writeFile(path.join(destination, 'ownership.json'), JSON.stringify({ ownerId, migratedAt: new Date().toISOString(), files: result.files }, null, 2), { flag: 'wx', mode: 0o600 });
  await security.updateAuth(current => {
    const user = current.users.find(item => item.id === ownerId);
    if (!user || user.storageReady) throw new Error('Owner activation state changed.');
    user.storageReady = true;
  });
  return { ...result, applied: true };
}

module.exports = { migrateOwner };
