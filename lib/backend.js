import crypto from 'node:crypto';

const GIST_ID = process.env.CONTENT_GIST_ID;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const SESSION_SECRET = process.env.SESSION_SECRET;
const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE;
const COOKIE_NAME = 'growup_admin_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const GIST_FILE = 'growup-content.json';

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

export async function readContent() {
  if (!isBackendConfigured()) return {};
  const gist = await githubRequest(`/gists/${GIST_ID}`);
  const file = gist.files?.[GIST_FILE];
  if (!file?.content) return {};
  const parsed = JSON.parse(file.content);
  return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
}

export async function writeContent(content) {
  if (!isBackendConfigured()) throw new Error('Backend is not configured');
  await githubRequest(`/gists/${GIST_ID}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ files: { [GIST_FILE]: { content: JSON.stringify(content, null, 2) } } }),
  });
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

export function createSessionCookie() {
  const expires = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ exp: expires })).toString('base64url');
  const token = `${payload}.${sign(payload)}`;
  return `${COOKIE_NAME}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${Math.floor(
    SESSION_TTL_MS / 1000
  )}`;
}

export function clearSessionCookie() {
  return `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`;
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

export function isAuthenticated(req) {
  if (!SESSION_SECRET) return false;
  const token = readCookies(req)[COOKIE_NAME];
  if (!token) return false;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return false;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return typeof exp === 'number' && exp > Date.now();
  } catch {
    return false;
  }
}

const attempts = new Map();
export function rateLimitLogin(req) {
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'local';
  const now = Date.now();
  const entry = attempts.get(ip) || { count: 0, resetAt: now + 60_000 };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + 60_000;
  }
  entry.count += 1;
  attempts.set(ip, entry);
  return entry.count <= 12;
}

export function sanitizeContent(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const serialized = JSON.stringify(input);
  if (!serialized || serialized.length > 300_000) return null;
  return JSON.parse(serialized);
}
