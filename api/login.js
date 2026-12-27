import {
  createSessionCookie,
  rateLimitLogin,
  sendJson,
  verifyPasscode,
} from '../lib/backend.js';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }
  if (!rateLimitLogin(req)) {
    return sendJson(res, 429, { ok: false, error: 'Too many attempts. Wait a minute and try again.' });
  }

  const passcode = req.body?.passcode;
  if (!verifyPasscode(passcode)) {
    return sendJson(res, 401, { ok: false, error: 'Incorrect passcode.' });
  }

  return sendJson(
    res,
    200,
    { ok: true },
    { 'Set-Cookie': createSessionCookie() }
  );
}
