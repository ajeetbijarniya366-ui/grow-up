import crypto from 'node:crypto';
import {
  createMemberCookie,
  hashPassword,
  isBackendConfigured,
  rateLimit,
  readUsers,
  sendJson,
  writeUsers,
} from '../../lib/backend.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'local';
  if (!rateLimit(`register:${ip}`, 15)) {
    return sendJson(res, 429, { ok: false, error: 'Too many requests. Please try again later.' });
  }
  if (!isBackendConfigured()) {
    return sendJson(res, 503, { ok: false, error: 'Backend is not configured.' });
  }

  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (name.length < 2 || name.length > 60) {
    return sendJson(res, 400, { ok: false, error: 'Please enter your name (2–60 characters).' });
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return sendJson(res, 400, { ok: false, error: 'Please enter a valid email address.' });
  }
  if (password.length < 6 || password.length > 128) {
    return sendJson(res, 400, { ok: false, error: 'Password must be at least 6 characters.' });
  }

  try {
    const users = await readUsers();
    if (users.some((user) => String(user.email).toLowerCase() === email)) {
      return sendJson(res, 409, { ok: false, error: 'An account with this email already exists. Please log in.' });
    }

    const user = {
      id: crypto.randomUUID(),
      name,
      email,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };
    await writeUsers([...users, user]);
    return sendJson(res, 200, { ok: true, user: { id: user.id, name: user.name, email: user.email } }, {
      'Set-Cookie': createMemberCookie(user),
    });
  } catch (error) {
    return sendJson(res, 502, { ok: false, error: error.message });
  }
}
