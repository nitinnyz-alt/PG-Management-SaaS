const fs = require('node:fs/promises');
const path = require('node:path');
const readline = require('node:readline/promises');
const { execFileSync } = require('node:child_process');
const security = require('../lib/security');
const { migrateOwner } = require('../lib/owner-migration');

async function privateDirectory() {
  await fs.mkdir(security.privateRoot, { recursive: true, mode: 0o700 });
  if (process.platform === 'win32') {
    const identity = execFileSync('whoami', ['/user', '/fo', 'csv', '/nh'], { encoding: 'utf8' });
    const sid = identity.match(/S-1-5-[0-9-]+/)?.[0];
    if (!sid) throw new Error('Could not verify local identity.');
    execFileSync('icacls', [security.privateRoot, '/inheritance:r', '/grant:r', `*${sid}:(OI)(CI)F`, '*S-1-5-18:(OI)(CI)F'], { stdio: 'pipe' });
  } else { await fs.chmod(security.privateRoot, 0o700); }
}

async function hiddenPassword(prompt) {
  if (!process.stdin.isTTY) throw new Error('Run account setup in an interactive terminal. Passwords cannot be supplied as command arguments.');
  process.stdout.write(prompt);
  return new Promise((resolve, reject) => {
    let password = '';
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding('utf8');
    const finish = () => { process.stdin.setRawMode(false); process.stdin.pause(); process.stdin.removeListener('data', onData); process.stdout.write('\n'); };
    const onData = chunk => {
      for (const char of chunk) {
        if (char === '\u0003') { finish(); reject(new Error('Cancelled.')); return; }
        if (char === '\r' || char === '\n') { finish(); resolve(password); return; }
        if (char === '\u007f' || char === '\b') password = Array.from(password).slice(0, -1).join('');
        else if (char >= ' ') password += char;
      }
    };
    process.stdin.on('data', onData);
  });
}

async function main() {
  const [command, ...args] = process.argv.slice(2);
  if (command === 'create-owner') {
    await privateDirectory();
    const input = readline.createInterface({ input: process.stdin, output: process.stdout });
    const email = await input.question('Owner email: ');
    input.close();
    const password = await hiddenPassword('Password (hidden, 12+ characters): ');
    const confirm = await hiddenPassword('Confirm password (hidden): ');
    if (password !== confirm) throw new Error('Passwords do not match.');
    const owner = await security.createOwner(email, password);
    console.log(`Owner created. Owner ID: ${owner.id}. Data activation requires a separate migration command.`);
    return;
  }
  if (command === 'migrate-owner') {
    const ownerId = args[0];
    const source = args[1];
    if (!ownerId || !source) throw new Error('Usage: node scripts/admin.js migrate-owner OWNER_ID SOURCE_DATA_DIRECTORY [--apply]');
    const apply = args.includes('--apply');
    if (apply) await privateDirectory();
    const result = await migrateOwner(ownerId, path.resolve(source), apply);
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  throw new Error('Use create-owner or migrate-owner. There is no public registration or password reset endpoint.');
}
main().catch(() => { console.error('Setup failed. Check command usage, directory permissions, account state and password requirements. No source data is overwritten.'); process.exitCode = 1; });
