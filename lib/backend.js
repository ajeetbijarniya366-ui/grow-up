import crypto from 'node:crypto';

const GIST_ID = process.env.CONTENT_GIST_ID;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const SESSION_SECRET = process.env.SESSION_SECRET;
const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE;
const CONTENT_FILE = 'growup-content.json';
const USERS_FILE = 'growup-users.json';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const ADMIN_COOKIE = 'growup_admin_session';
const MEMBER_COOKIE = 'growup_member_session';

export function isBackendConfigured() {
  return Boolean(GIST_ID && GITHUB_TOKEN && SESSION_SECRET && ADMIN_PASSCODE);
}

export function sendJson(res, status, data, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  Object.entries(extraHeaders).forEach(([key, value]) => res.setHeader(key, value));
  res.end(JSON.stringify(data));
}

async function githubRequest(path, options = {}) {
  const response = await fetch(`https://api.github.com${path}`, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'grow-up-admin',
      ...(options.headers || {}),
    },
  });

  const text = await response.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = {};
  }
  if (!response.ok) {
    throw new Error(data.message || `GitHub API error ${response.status}`);
  }
  return data;
}

export async function readGist() {
  if (!isBackendConfigured()) return null;
  return githubRequest(`/gists/${GIST_ID}`);
}

export async function readGistFile(fileName) {
  const gist = await readGist();
  return gist?.files?.[fileName]?.content ?? null;
}

export async function readGistMeta() {
  const gist = await readGist();
  return gist ? { updatedAt: gist.updated_at, version: gist.history?.length ?? 0 } : null;
}

export async function writeGistFile(fileName, content) {
  if (!isBackendConfigured()) throw new Error('Backend is not configured');
  await githubRequest(`/gists/${GIST_ID}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ files: { [fileName]: { content } } }),
  });
}

export async function readContent() {
  const raw = await readGistFile(CONTENT_FILE);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export async function writeContent(content) {
  return writeGistFile(CONTENT_FILE, JSON.stringify(content, null, 2));
}

export async function readUsers() {
  const raw = await readGistFile(USERS_FILE);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeUsers(users) {
  return writeGistFile(USERS_FILE, JSON.stringify(users, null, 2));
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  if (typeof stored !== 'string' || !stored.includes(':')) return false;
  const [salt, expectedHex] = stored.split(':');
  const hash = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  return hash.length === expected.length && crypto.timingSafeEqual(hash, expected);
}

function sign(payload) {
  return crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
}

export function verifyPasscode(input) {
  if (!ADMIN_PASSCODE || typeof input !== 'string') return false;
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(ADMIN_PASSCODE).digest();
  return crypto.timingSafeEqual(a, b);
}

function encodeCookie(name, payload) {
  const expires = Date.now() + SESSION_TTL_MS;
  const body = Buffer.from(JSON.stringify({ ...payload, exp: expires })).toString('base64url');
  const token = `${body}.${sign(body)}`;
  return `${name}=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${Math.floor(
    SESSION_TTL_MS / 1000
  )}`;
}

export function createSessionCookie() {
  return encodeCookie(ADMIN_COOKIE, { role: 'admin' });
}

export function createMemberCookie(user) {
  return encodeCookie(MEMBER_COOKIE, { role: 'member', sub: user.id, name: user.name, email: user.email });
}

export function clearSessionCookie() {
  return `${ADMIN_COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`;
}

export function clearMemberCookie() {
  return `${MEMBER_COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`;
}

export function readCookies(req) {
  const header = req.headers.cookie || '';
  return Object.fromEntries(
    header
      .split(';')
      .map((part) => part.trim().split('='))
      .filter(([key]) => Boolean(key))
      .map(([key, ...rest]) => [key, decodeURIComponent(rest.join('='))])
  );
}

export function readSession(req, cookieName = ADMIN_COOKIE) {
  if (!SESSION_SECRET) return null;
  const token = readCookies(req)[cookieName];
  if (!token) return null;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return typeof data.exp === 'number' && data.exp > Date.now() ? data : null;
  } catch {
    return null;
  }
}

export function isAuthenticated(req, cookieName = ADMIN_COOKIE) {
  return Boolean(readSession(req, cookieName));
}

const attempts = new Map();
export function rateLimit(key, max = 12) {
  const now = Date.now();
  const entry = attempts.get(key) || { count: 0, resetAt: now + 60_000 };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + 60_000;
  }
  entry.count += 1;
  attempts.set(key, entry);
  return entry.count <= max;
}

export function rateLimitLogin(req) {
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'local';
  return rateLimit(`admin:${ip}`, 12);
}

export function sanitizeContent(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const serialized = JSON.stringify(input);
  if (!serialized || serialized.length > 300_000) return null;
  return JSON.parse(serialized);
}
