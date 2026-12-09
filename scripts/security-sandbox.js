// Interactive, disposable authentication demo. It never reads operational data.
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');

async function main() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'pg-login-sandbox-'));
  process.env.PG_PRIVATE_DIR = path.join(root, 'private');
  process.env.NODE_ENV = 'development';
  console.log('Disposable local sandbox. Choose test credentials at the prompts. No operational records are copied.');
  const setup = spawnSync(process.execPath, [path.join(__dirname, 'admin.js'), 'create-owner'], { stdio: 'inherit', env: process.env });
  if (setup.status !== 0) throw new Error('Account setup did not complete.');
  const security = require('../lib/security');
  const owner = (await security.readAuth()).users[0];
  const fixture = path.join(root, 'synthetic-data');
  await fs.mkdir(fixture);
  await fs.writeFile(path.join(fixture, 'tenants.json'), JSON.stringify({ tenants: [], rooms: [], invoices: [], staff: [], rationInventory: [], expenses: [], roomElectricity: [], sharedMeterGroups: [], commonMeterEntries: [] }));
  await fs.writeFile(path.join(fixture, 'buildings.json'), JSON.stringify([{ id: 'default-building', name: 'Security Sandbox' }]));
  await fs.writeFile(path.join(fixture, 'settings.json'), '{}');
  await require('../lib/owner-migration').migrateOwner(owner.id, fixture, true);
  const server = require('../server').listen(0, '127.0.0.1', () => {
    console.log(`Sandbox login: http://127.0.0.1:${server.address().port}/login`);
    console.log('Use the test credentials you just chose. Stop with Ctrl+C.');
  });
  let stopping = false;
  const stop = () => {
    if (stopping) return;
    stopping = true;
    process.stdin.pause();
    server.close(async () => {
    if (path.dirname(root) === os.tmpdir() && path.basename(root).startsWith('pg-login-sandbox-')) await fs.rm(root, { recursive: true, force: true });
    process.exit(0);
    });
  };
  process.once('SIGINT', stop);
  if (process.stdin.isTTY) {
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.on('data', chunk => { if (chunk.toString().includes('\u0003')) { process.stdin.setRawMode(false); stop(); } });
  }
}
main().catch(() => { console.error('Sandbox could not start. Check local permissions and account requirements.'); process.exitCode = 1; });
