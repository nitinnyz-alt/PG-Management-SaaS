const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const vm = require('node:vm');
const runNode = promisify(execFile);

let root, security, app, server, base, ownerA, ownerB, authA, authB, baseline, passwordA, passwordB;
const sourceData = path.join(__dirname, '..', 'data');
const hash = buffer => crypto.createHash('sha256').update(buffer).digest('hex');
const password = () => `Synthetic-${crypto.randomBytes(18).toString('base64url')}`;
async function dataHashes() {
  return Promise.all(['tenants.json', 'buildings.json', 'settings.json'].map(async name => [name, hash(await fs.readFile(path.join(sourceData, name)))]));
}
async function request(url, { auth, method = 'GET', body, headers = {}, redirect = 'manual' } = {}) {
  const response = await fetch(base + url, { method, redirect, headers: { ...(auth ? { Cookie: auth.cookie, 'X-CSRF-Token': auth.csrf } : {}), ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await response.text();
  let data; try { data = JSON.parse(text); } catch { data = text; }
  return { response, status: response.status, data, text };
}
async function login(email, pass) {
  const result = await request('/api/auth/login', { method: 'POST', body: { email, password: pass } });
  assert.equal(result.status, 200);
  return { cookie: result.response.headers.get('set-cookie').split(';')[0], csrf: result.data.csrfToken, result };
}
async function seed(owner, label) {
  const source = path.join(root, `fixture-${label}`);
  await fs.mkdir(source);
  const tenant = { id: `${label}-tenant`, tenantId: `${label}-tenant`, name: `Synthetic ${label}`, phone: '0000000000', room: '101', bed: 'A', bedNumber: 'A', monthlyRent: 11000, buildingId: 'default-building', roomType: 'Single Sharing', bedCapacity: 2, dueDate: '2026-12-05', billingCycleDate: 5, electricity: [] };
  const data = { tenants: [tenant], rooms: [{ id: `${label}-room`, buildingId: 'default-building', roomNumber: '101', roomType: 'Double Sharing', totalBedCapacity: 2, monthlyRent: 11000, electricityLinked: true }], invoices: [{ id: `${label}-invoice`, tenantId: tenant.id, buildingId: 'default-building', rentAmount: 11000, electricityBill: 0, totalAmount: 11000, totalPayable: 11000, paidAmount: 0, remainingAmount: 11000, billingMonth: '2026-12', paymentStatus: 'Unpaid', payments: [] }], staff: [{ id: `${label}-staff`, buildingId: 'default-building', name: `Synthetic Staff ${label}`, monthlySalary: 1000 }], expenses: [], rationInventory: [], roomElectricity: [], sharedMeterGroups: [], commonMeterEntries: [] };
  await fs.writeFile(path.join(source, 'tenants.json'), JSON.stringify(data));
  await fs.writeFile(path.join(source, 'buildings.json'), JSON.stringify([{ id: 'default-building', name: `Synthetic ${label}` }, { id: `${label}-building`, name: `Other ${label}` }]));
  await fs.writeFile(path.join(source, 'settings.json'), JSON.stringify({ appearance: { theme: 'classic-white', accentColor: '#2563eb' } }));
  return source;
}

test.before(async () => {
  baseline = await dataHashes();
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'pg-security-'));
  process.env.PG_PRIVATE_DIR = path.join(root, 'private');
  delete process.env.NODE_ENV;
  security = require('../lib/security');
  const passA = password(), passB = password();
  passwordA = passA;
  passwordB = passB;
  ownerA = await security.createOwner('owner-a@example.invalid', passA);
  ownerB = await security.createOwner('owner-b@example.invalid', passB);
  const { migrateOwner } = require('../lib/owner-migration');
  await migrateOwner(ownerA.id, await seed(ownerA, 'a'), true);
  await migrateOwner(ownerB.id, await seed(ownerB, 'b'), true);
  app = require('../server');
  server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
  authA = await login('owner-a@example.invalid', passA);
  authB = await login('owner-b@example.invalid', passB);
});

test('valid credentials create opaque HttpOnly SameSite sessions; passwords are hashed', async () => {
  const cookie = authA.result.response.headers.get('set-cookie');
  assert.match(cookie, /HttpOnly/i); assert.match(cookie, /SameSite=Strict/i);
  assert.ok(!authA.cookie.includes(ownerA.id));
  const state = await security.readAuth();
  assert.match(state.users[0].passwordHash, /^\$2[ab]\$12\$/);
  assert.ok(state.sessions.every(session => !authA.cookie.includes(session.hash)));
  assert.equal((await request('/api/auth/session', { auth: authA })).data.user.id, ownerA.id);
});

test('incorrect and unknown credentials receive the same generic error', async () => {
  const a = await request('/api/auth/login', { method: 'POST', body: { email: 'owner-a@example.invalid', password: 'WrongPassword123' } });
  const b = await request('/api/auth/login', { method: 'POST', body: { email: 'unknown@example.invalid', password: 'WrongPassword123' } });
  assert.equal(a.status, 401); assert.equal(b.status, 401); assert.equal(a.data.message, b.data.message);
});

test('every registered operational API route rejects unauthenticated requests', async () => {
  for (const layer of app._router.stack) {
    if (!layer.route || !String(layer.route.path).startsWith('/api/') || String(layer.route.path).startsWith('/api/auth/')) continue;
    for (const method of Object.keys(layer.route.methods)) {
      const url = layer.route.path.replace(/:[A-Za-z]+/g, 'synthetic-foreign');
      assert.equal((await request(url, { method: method.toUpperCase(), ...(method !== 'get' ? { body: {} } : {}) })).status, 401, `${method} ${url}`);
    }
  }
});

test('dashboard and direct files are protected; only login assets are public', async () => {
  for (const url of ['/', '/index.html', '/script.js', '/styles.css', '/auth-client.js', '/uploads/proof.pdf', '/data/tenants.json', '/.env']) {
    const result = await request(url); assert.equal(result.status, 302, url); assert.equal(result.response.headers.get('location'), '/login');
  }
  for (const url of ['/login', '/login.css', '/login.js']) assert.equal((await request(url)).status, 200);
  for (const url of ['/uploads/proof.pdf', '/data/tenants.json', '/.env', '/auth.json', '/lib/security.js']) assert.equal((await request(url, { auth: authA })).status, 404);
});

test('owner partition isolates same-ID buildings, tenants, settings and aggregate scopes', async () => {
  const a = await request('/api/tenants?includeInactive=true', { auth: authA });
  const b = await request('/api/tenants?includeInactive=true', { auth: authB });
  assert.equal(a.data[0].id, 'a-tenant'); assert.equal(b.data[0].id, 'b-tenant');
  assert.equal((await request('/api/tenants?buildingId=b-building', { auth: authA })).status, 404);
  assert.equal((await request('/api/buildings/b-building', { auth: authA, method: 'DELETE' })).status, 404);
  assert.equal((await request('/api/tenants/b-tenant/notes', { auth: authA, method: 'POST', body: { text: 'blocked' } })).status, 404);
  assert.equal((await request('/api/invoices/b-invoice/pay', { auth: authA, method: 'POST', body: { amount: 1 } })).status, 404);
  assert.equal((await request('/api/settings', { auth: authA, method: 'POST', body: { dashboardScope: 'all', appearance: { theme: 'emerald-green', accentColor: '#059669' } } })).status, 200);
  const analytics = await request('/api/visual-analytics', { auth: authA });
  assert.equal(analytics.status, 200); assert.ok(!analytics.text.includes('Synthetic b'));
  const settingsB = await request('/api/settings', { auth: authB });
  assert.equal(settingsB.data.appearance.theme, 'classic-white');
  assert.equal((await request('/api/rooms?buildingId=a-building', { auth: authA, method: 'POST', body: { buildingId: 'b-building' } })).status, 400);
});

test('CSRF and cross-origin writes are rejected', async () => {
  assert.equal((await request('/api/settings', { method: 'POST', body: {}, headers: { Cookie: authA.cookie } })).status, 403);
  assert.equal((await request('/api/settings', { auth: authA, method: 'POST', body: {}, headers: { Origin: 'https://evil.example' } })).status, 403);
  assert.equal((await request('/api/auth/login', { method: 'POST', body: {}, headers: { Origin: 'https://evil.example' } })).status, 403);
});

test('existing read workflows remain available within the authenticated owner store', async () => {
  for (const url of ['/api/buildings', '/api/rooms', '/api/tenants', '/api/staff', '/api/ration', '/api/expenses?filter=all-time', '/api/expenses/dashboard', '/api/invoices', '/api/electricity/rooms', '/api/electricity/shared-groups', '/api/electricity/common-meter', '/api/dashboard', '/api/analytics', '/api/visual-analytics', '/api/analytics/occupancy', '/api/staff-dashboard']) {
    assert.equal((await request(url, { auth: authA })).status, 200, url);
  }
});

test('browser fetch integration attaches CSRF without changing entered payloads', async () => {
  const calls = [];
  const context = {
    URL, URLSearchParams, Headers, Request,
    location: { href: 'http://localhost/', origin: 'http://localhost', replace() {} },
    document: { addEventListener() {} },
    window: { addEventListener() {}, fetch: async (input, options) => {
      calls.push({ input, options });
      return String(input).endsWith('/api/auth/session') ? { ok: true, json: async () => ({ user: { storageReady: true }, csrfToken: 'synthetic-csrf' }) } : { status: 200, ok: true };
    } }
  };
  vm.runInNewContext(await fs.readFile(path.join(__dirname, '..', 'public', 'auth-client.js'), 'utf8'), context);
  const body = JSON.stringify({ type: 'partial', amount: '1500' });
  await context.window.fetch('/api/invoices/synthetic/pay', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
  assert.equal(calls.at(-1).options.headers.get('X-CSRF-Token'), 'synthetic-csrf');
  assert.equal(calls.at(-1).options.body, body);
  assert.equal(calls.at(-1).options.credentials, 'same-origin');
});

test('permanent deletion is blocked; archival preserves tenants and invoices and releases bed', async () => {
  assert.equal((await request('/api/tenants/a-tenant?permanent=true&confirm=DELETE%20TENANT%20PERMANENTLY', { auth: authA, method: 'DELETE' })).status, 403);
  const result = await request('/api/tenants/a-tenant/vacate', { auth: authA, method: 'POST', body: { vacateDate: '2026-12-01', reasonForLeaving: 'Other' } });
  assert.equal(result.status, 200); assert.equal(result.data.tenant.status, 'Vacated');
  assert.equal((await request('/api/tenants', { auth: authA })).data.length, 0);
  assert.equal((await request('/api/tenants?includeInactive=true', { auth: authA })).data.length, 1);
  assert.equal((await request('/api/invoices', { auth: authA })).data.invoices.length, 1);
  const rooms = await request('/api/rooms', { auth: authA }); assert.equal(rooms.data.rooms[0].occupiedBeds, 0);
});

test('authorized payments preserve manually entered values and the other owner data', async () => {
  const aFile = security.ownerDirectory(ownerA.id) + '/tenants.json';
  const before = hash(await fs.readFile(aFile));
  const result = await request('/api/invoices/b-invoice/pay', { auth: authB, method: 'POST', headers: { 'Idempotency-Key': crypto.randomUUID() }, body: { type: 'partial', amount: '1500' } });
  assert.equal(result.status, 200); assert.equal(result.data.invoice.paidAmount, 1500);
  assert.equal(result.data.invoice.payments.at(-1).amount, 1500);
  assert.equal(hash(await fs.readFile(aFile)), before);
});

test('migration preview is read-only; copy preserves exact bytes; reapply refuses overwrite', async () => {
  const { migrateOwner } = require('../lib/owner-migration');
  const owner = await security.createOwner('migration@example.invalid', password());
  const fixture = await seed(owner, 'migration');
  const result = await migrateOwner(owner.id, fixture);
  assert.equal(result.applied, false);
  await assert.rejects(fs.access(security.ownerDirectory(owner.id)));
  await migrateOwner(owner.id, fixture, true);
  for (const name of ['tenants.json', 'buildings.json', 'settings.json']) assert.deepEqual(await fs.readFile(path.join(fixture, name)), await fs.readFile(path.join(security.ownerDirectory(owner.id), name)));
  await assert.rejects(migrateOwner(owner.id, fixture, true), /refusing/);
});

test('production cookies are Secure and restart preserves sessions', async () => {
  const code = `
    const security=require('./lib/security');
    (async()=>{
      const session=await security.readAuth();
      const stored=session.sessions.find(s=>s.userId===process.env.TEST_OWNER_ID);
      if(!stored)throw new Error('Persisted session missing');
      const app=require('./server');
      const server=app.listen(0,'127.0.0.1',async()=>{
        try{
          const origin='http://127.0.0.1:'+server.address().port;
          const login=await fetch(origin+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://pg.example.invalid'},body:JSON.stringify({email:'owner-a@example.invalid',password:process.env.TEST_PASSWORD})});
          const cookie=login.headers.get('set-cookie')||'';
          if(login.status!==200||!cookie.startsWith('__Host-pg_session=')||!cookie.includes('Secure')||!cookie.includes('HttpOnly')||!cookie.includes('SameSite=Strict'))throw new Error('Production cookie flags missing');
          const sessionResponse=await fetch(origin+'/api/auth/session',{headers:{Cookie:process.env.TEST_COOKIE.replace('pg_session=','__Host-pg_session=')}});
          if(sessionResponse.status!==200)throw new Error('Restarted session rejected');
          const result=await sessionResponse.json();
          if(result.user.id!==process.env.TEST_OWNER_ID)throw new Error('Wrong owner');
          process.stdout.write('production-session-ok');
        }catch(e){process.stderr.write(e.message);process.exitCode=1;}finally{server.close();}
      });
    })().catch(()=>{process.exitCode=1});
  `;
  const result = await runNode(process.execPath, ['-e', code], { cwd: path.join(__dirname, '..'), env: { ...process.env, NODE_ENV: 'production', PG_APP_ORIGIN: 'https://pg.example.invalid', TEST_OWNER_ID: ownerA.id, TEST_COOKIE: authA.cookie, TEST_PASSWORD: passwordA } });
  assert.match(result.stdout, /production-session-ok/);
});

test('external attachment references fail closed before owner activation', async () => {
  const owner = await security.createOwner('documents@example.invalid', password());
  const fixture = await seed(owner, 'documents');
  const file = path.join(fixture, 'tenants.json');
  const data = JSON.parse(await fs.readFile(file, 'utf8'));
  data.tenants[0].documents = [{ path: '/uploads/synthetic.pdf' }];
  await fs.writeFile(file, JSON.stringify(data));
  await assert.rejects(require('../lib/owner-migration').migrateOwner(owner.id, fixture, true), /private-file mapping/);
  assert.equal((await security.readAuth()).users.find(u => u.id === owner.id).storageReady, false);
});

test('unactivated owners and future staff roles cannot enter the dashboard', async () => {
  const pass = password(); const owner = await security.createOwner('pending@example.invalid', pass);
  const auth = await login('pending@example.invalid', pass);
  assert.equal((await request('/api/tenants', { auth })).status, 409);
  await security.updateAuth(state => { const user = state.users.find(u => u.id === owner.id); user.role = 'staff'; user.storageReady = true; });
  assert.equal((await request('/api/tenants', { auth })).status, 403);
});

test('logout invalidates persisted session and expired sessions are rejected', async () => {
  assert.equal((await request('/api/auth/logout', { auth: authB, method: 'POST' })).status, 200);
  assert.equal((await request('/api/auth/session', { auth: authB })).status, 401);
  await security.updateAuth(state => { state.sessions.filter(s => s.userId === ownerA.id).forEach(s => { s.expiresAt = Date.now() - 1; }); });
  assert.equal((await request('/api/auth/session', { auth: authA })).status, 401);
});

test('alternating successful owner logins do not exhaust the shared IP allowance', async () => {
  for (let i = 0; i < 10; i++) {
    const auth = await login(i % 2 ? 'owner-b@example.invalid' : 'owner-a@example.invalid', i % 2 ? passwordB : passwordA);
    assert.equal((await request('/api/auth/logout', { auth, method: 'POST' })).status, 200);
  }
});

test('new tenants persist across login sessions and stay isolated to their owner', async () => {
  const before = await login('owner-b@example.invalid', passwordB);
  const created = await request('/api/tenants', { auth: before, method: 'POST', body: {
    name: 'Synthetic Persistence Tenant', phone: '0000000000', room: '101', bed: 'B',
    roomType: 'Double Sharing', bedCapacity: 2, monthlyRent: 10000,
    dueDate: '2026-12-05', billingCycleDate: 5
  } });
  assert.equal(created.status, 201);
  assert.ok(created.data.id);
  assert.equal((await request('/api/auth/logout', { auth: before, method: 'POST' })).status, 200);
  assert.equal((await request('/api/tenants', { auth: before })).status, 401);
  const after = await login('owner-b@example.invalid', passwordB);
  assert.notEqual(after.cookie, before.cookie);
  const rows = await request('/api/tenants', { auth: after });
  assert.equal(rows.data.find(tenant => tenant.id === created.data.id)?.bed, 'B');
  const other = await login('owner-a@example.invalid', passwordA);
  const otherRows = await request('/api/tenants', { auth: other });
  assert.ok(!otherRows.data.some(tenant => tenant.id === created.data.id));
});

test('dashboard startup handles logout race when an in-flight read returns 401', async () => {
  const redirects = [];
  const publicDir = path.join(__dirname, '..', 'public');
  const context = vm.createContext({
    URL, Headers, Request,
    location: { href: 'http://localhost/', origin: 'http://localhost', replace: url => redirects.push(url) },
    document: { addEventListener() {} },
    window: { addEventListener() {}, fetch: async input => input === '/api/auth/session'
      ? { ok: true, json: async () => ({ user: { storageReady: true }, csrfToken: 'synthetic' }) }
      : { status: 401 } }
  });
  vm.runInContext(await fs.readFile(path.join(publicDir, 'auth-client.js'), 'utf8'), context);
  const source = await fs.readFile(path.join(publicDir, 'script.js'), 'utf8');
  const startup = source.slice(source.lastIndexOf('refreshPage().catch('));
  assert.match(startup, /^refreshPage\(\)\.catch/);
  context.refreshPage = () => context.window.fetch('/api/tenants');
  await vm.runInContext(startup, context);
  assert.deepEqual(redirects, ['/login']);
});

test('brute force limit returns 429 without leaking account state', async () => {
  let result;
  for (let i = 0; i < 10; i++) {
    result = await request('/api/auth/login', { method: 'POST', body: { email: 'attack@example.invalid', password: 'WrongPassword123' } });
    if (result.status === 429) break;
  }
  assert.equal(result.status, 429);
  const retryAfter = Number(result.response.headers.get('retry-after'));
  assert.ok(retryAfter > 0 && retryAfter <= 900);
});

test.after(async () => {
  if (server) await new Promise(resolve => server.close(resolve));
  assert.deepEqual(await dataHashes(), baseline, 'Operational data must remain byte-for-byte unchanged.');
  // Only remove this run's newly-created synthetic fixture directory.
  if (root && path.dirname(root) === os.tmpdir() && path.basename(root).startsWith('pg-security-')) await fs.rm(root, { recursive: true, force: true });
});
