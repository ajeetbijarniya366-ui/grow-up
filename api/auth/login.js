import {
  createMemberCookie,
  isBackendConfigured,
  rateLimit,
  readUsers,
  sendJson,
  verifyPassword,
} from '../../lib/backend.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'local';
  if (!rateLimit(`member-login:${ip}`, 15)) {
    return sendJson(res, 429, { ok: false, error: 'Too many attempts. Please try again later.' });
  }
  if (!isBackendConfigured()) {
    return sendJson(res, 503, { ok: false, error: 'Backend is not configured.' });
  }

  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (!email || !password) {
    return sendJson(res, 400, { ok: false, error: 'Please enter email and password.' });
  }

  try {
    const users = await readUsers();
    const user = users.find((entry) => String(entry.email).toLowerCase() === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return sendJson(res, 401, { ok: false, error: 'Incorrect email or password.' });
    }
    return sendJson(res, 200, { ok: true, user: { id: user.id, name: user.name, email: user.email } }, {
      'Set-Cookie': createMemberCookie(user),
    });
  } catch (error) {
    return sendJson(res, 502, { ok: false, error: error.message });
  }
}
