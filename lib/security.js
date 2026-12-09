const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { AsyncLocalStorage } = require('node:async_hooks');
const bcrypt = require('bcryptjs');

const ownerContext = new AsyncLocalStorage();
const privateRoot = path.resolve(process.env.PG_PRIVATE_DIR || path.join(process.env.LOCALAPPDATA || os.homedir(), 'PGManagement', 'private'));
const relativePrivate = path.relative(path.resolve(__dirname, '..'), privateRoot);
if (!relativePrivate.startsWith(`..${path.sep}`) && relativePrivate !== '..' && !path.isAbsolute(relativePrivate)) throw new Error('PG_PRIVATE_DIR must be outside the source repository.');
const authFile = path.join(privateRoot, 'auth.json');
const production = process.env.NODE_ENV === 'production';
const cookieName = production ? '__Host-pg_session' : 'pg_session';
const ttlMs = Math.max(100, Math.min(Number(process.env.PG_SESSION_TTL_MS) || 8 * 3600000, 24 * 3600000));
let authQueue = Promise.resolve();
const loginAttempts = new Map();
const maxAttempts = Math.max(2, Number(process.env.PG_LOGIN_ATTEMPTS) || 8);
const windowMs = 15 * 60000;
const unknownUserHash = bcrypt.hashSync(crypto.randomBytes(32).toString('hex'), 12);
const digest = value => crypto.createHash('sha256').update(value).digest('hex');
const token = () => crypto.randomBytes(32).toString('base64url');
const safeEqual = (a, b) => typeof a === 'string' && typeof b === 'string' && Buffer.byteLength(a) === Buffer.byteLength(b) && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

function ownerDirectory(id) {
  if (!/^[a-f0-9-]{36}$/.test(id)) throw new Error('Invalid owner identity.');
  return path.join(privateRoot, 'owners', id);
}

function ownerFiles() {
  const owner = ownerContext.getStore();
  if (!owner) throw new Error('Authenticated owner context is required.');
  const dir = ownerDirectory(owner.id);
  return { data: path.join(dir, 'tenants.json'), buildings: path.join(dir, 'buildings.json'), settings: path.join(dir, 'settings.json') };
}

async function readAuth() {
  try {
    const state = JSON.parse(await fs.readFile(authFile, 'utf8'));
    if (!Array.isArray(state.users) || !Array.isArray(state.sessions)) throw new Error('Invalid authentication store.');
    return state;
  } catch (error) {
    if (error.code === 'ENOENT') return { version: 1, users: [], sessions: [] };
    throw error;
  }
}

function updateAuth(change) {
  const result = authQueue.then(async () => {
    const state = await readAuth();
    const value = await change(state);
    state.sessions = state.sessions.filter(session => session.expiresAt > Date.now());
    await fs.mkdir(privateRoot, { recursive: true, mode: 0o700 });
    const temporary = `${authFile}.${crypto.randomUUID()}.tmp`;
    await fs.writeFile(temporary, JSON.stringify(state, null, 2), { flag: 'wx', mode: 0o600 });
    await fs.rename(temporary, authFile);
    return value;
  });
  authQueue = result.catch(() => {});
  return result;
}

function publicUser(user) {
  return { id: user.id, email: user.email, role: user.role, storageReady: user.storageReady === true };
}

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase();
}

async function createOwner(email, password) {
  email = normalizeEmail(email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) throw new Error('A valid email is required.');
  if (typeof password !== 'string' || password.length < 12 || Buffer.byteLength(password, 'utf8') > 72) throw new Error('Use at least 12 characters and at most 72 UTF-8 bytes.');
  const passwordHash = await bcrypt.hash(password, 12);
  return updateAuth(state => {
    if (state.users.some(user => user.email === email)) throw new Error('That account already exists.');
    const user = { id: crypto.randomUUID(), email, passwordHash, role: 'owner', active: true, storageReady: false, sessionVersion: 1, createdAt: new Date().toISOString(), recovery: { enabled: false } };
    state.users.push(user);
    return publicUser(user);
  });
}

async function identify(req) {
  const cookie = String(req.headers.cookie || '').split(';').map(part => part.trim()).find(part => part.startsWith(`${cookieName}=`));
  const value = cookie?.slice(cookieName.length + 1);
  if (!value || !/^[A-Za-z0-9_-]{43}$/.test(value)) return null;
  const state = await readAuth();
  const session = state.sessions.find(item => item.hash === digest(value) && item.expiresAt > Date.now());
  if (!session) return null;
  const user = state.users.find(item => item.id === session.userId && item.active && item.sessionVersion === session.version);
  return user ? { user, session } : null;
}

function cookieOptions() {
  return { httpOnly: true, secure: production, sameSite: 'strict', path: '/' };
}

function sameOrigin(req) {
  const origin = req.get('origin');
  const configured = process.env.PG_APP_ORIGIN;
  const expected = configured || `${req.protocol}://${req.get('host')}`;
  return !origin || origin === expected;
}

function mountAuthentication(app) {
  if (production && (!process.env.PG_APP_ORIGIN || !/^https:\/\/[^/]+$/.test(process.env.PG_APP_ORIGIN))) throw new Error('Production requires PG_APP_ORIGIN set to the exact HTTPS origin.');
  app.use((req, res, next) => {
    res.set({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin', 'X-Frame-Options': 'DENY', 'Cross-Origin-Resource-Policy': 'same-origin' });
    res.set('Content-Security-Policy', "default-src 'self'; script-src 'self' https://cdn.jsdelivr.net 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
    if (production) res.set('Strict-Transport-Security', 'max-age=31536000');
    next();
  });
  app.post('/api/auth/login', async (req, res) => {
    try {
      if (!sameOrigin(req) || req.get('sec-fetch-site') === 'cross-site') return res.status(403).json({ message: 'Invalid request origin.' });
      const email = normalizeEmail(req.body?.email);
      const password = req.body?.password;
      const now = Date.now();
      for (const [key, entry] of loginAttempts) if (entry.until <= now && !entry.pending) loginAttempts.delete(key);
      const keys = [`ip:${digest(String(req.ip))}`, `email:${digest(email)}`];
      const blocked = keys.map(key => loginAttempts.get(key)).filter(entry => entry && entry.count + entry.pending >= maxAttempts);
      if (blocked.length || loginAttempts.size > 10000) {
        res.set('Retry-After', String(Math.max(1, Math.ceil(Math.max(...blocked.map(entry => entry.until - now), blocked.length ? 0 : windowMs) / 1000))));
        return res.status(429).json({ message: 'Too many login attempts. Try again later.' });
      }
      const entries = keys.map(key => {
        const entry = loginAttempts.get(key) || { count: 0, pending: 0, until: now + windowMs };
        entry.pending++;
        loginAttempts.set(key, entry);
        return entry;
      });
      let user, valid;
      try {
        const state = await readAuth();
        user = state.users.find(item => item.email === email && item.active && item.role === 'owner');
        const validShape = typeof password === 'string' && Buffer.byteLength(password, 'utf8') <= 72 && password.length <= 256;
        const matches = await bcrypt.compare(validShape ? password : '', user?.passwordHash || unknownUserHash);
        valid = Boolean(user && validShape && matches);
        if (!valid) entries.forEach(entry => { entry.count++; });
        else entries[1].count = 0;
      } finally {
        entries.forEach((entry, index) => {
          entry.pending--;
          if (!entry.pending && !entry.count) loginAttempts.delete(keys[index]);
        });
      }
      if (!valid) return res.status(401).json({ message: 'Email or password is incorrect.' });
      const value = token();
      const csrfToken = token();
      const previous = await identify(req);
      await updateAuth(current => {
        if (previous) current.sessions = current.sessions.filter(item => item.hash !== previous.session.hash);
        current.sessions.push({ hash: digest(value), csrfToken, userId: user.id, version: user.sessionVersion, expiresAt: Date.now() + ttlMs });
      });
      res.cookie(cookieName, value, { ...cookieOptions(), maxAge: ttlMs });
      return res.json({ success: true, user: publicUser(user), csrfToken });
    } catch { return res.status(503).json({ message: 'Login is temporarily unavailable.' }); }
  });
  app.get('/api/auth/session', async (req, res) => {
    try {
      const identity = await identify(req);
      if (!identity) return res.status(401).json({ message: 'Please sign in.' });
      return res.json({ user: publicUser(identity.user), csrfToken: identity.session.csrfToken, expiresAt: identity.session.expiresAt });
    } catch { return res.status(503).json({ message: 'Session service unavailable.' }); }
  });
  app.post('/api/auth/logout', async (req, res) => {
    try {
      const identity = await identify(req);
      if (!identity) return res.status(401).json({ message: 'Please sign in.' });
      if (!sameOrigin(req) || !safeEqual(req.get('x-csrf-token'), identity.session.csrfToken)) return res.status(403).json({ message: 'Invalid security token.' });
      await updateAuth(state => { state.sessions = state.sessions.filter(item => item.hash !== identity.session.hash); });
      res.clearCookie(cookieName, cookieOptions());
      return res.json({ success: true });
    } catch { return res.status(503).json({ message: 'Logout could not complete. Try again.' }); }
  });
}

async function protect(req, res, next) {
  try {
    const identity = await identify(req);
    if (!identity) return req.path.startsWith('/api/') ? res.status(401).json({ message: 'Please sign in.' }) : res.redirect('/login');
    if (identity.user.role !== 'owner') return res.status(403).json({ message: 'Owner access required.' });
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && (!sameOrigin(req) || !safeEqual(req.get('x-csrf-token'), identity.session.csrfToken))) return res.status(403).json({ message: 'Invalid security token.' });
    if (!identity.user.storageReady) return req.path.startsWith('/api/') ? res.status(409).json({ code: 'OWNER_SETUP_REQUIRED', message: 'An administrator must prepare this owner data store.' }) : res.redirect('/login?setup=required');
    req.owner = publicUser(identity.user);
    return ownerContext.run(req.owner, next);
  } catch { return res.status(503).json({ message: 'Access verification unavailable.' }); }
}

async function authorizeBuilding(req, res, next) {
  try {
    if (req.query.permanent === 'true' && /^\/tenants\//.test(req.path) && req.method === 'DELETE') return res.status(403).json({ message: 'Permanent tenant deletion is disabled. Use archival workflows.' });
    if (req.path === '/buildings' || req.path.startsWith('/buildings/')) return next();
    const requested = req.query.buildingId || req.body?.buildingId || 'default-building';
    if (typeof requested !== 'string' || (req.query.buildingId && req.body?.buildingId && req.query.buildingId !== req.body.buildingId)) return res.status(400).json({ message: 'Invalid building selection.' });
    const buildings = JSON.parse(await fs.readFile(ownerFiles().buildings, 'utf8'));
    const list = Array.isArray(buildings) ? buildings : buildings.buildings;
    if (!Array.isArray(list) || !list.some(building => building.id === requested)) return res.status(404).json({ message: 'Building not found.' });
    next();
  } catch { res.status(503).json({ message: 'Building access verification unavailable.' }); }
}

module.exports = { privateRoot, ownerContext, ownerDirectory, ownerFiles, readAuth, updateAuth, createOwner, mountAuthentication, protect, authorizeBuilding, publicUser };
