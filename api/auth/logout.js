import { clearMemberCookie, sendJson } from '../../lib/backend.js';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }
  return sendJson(res, 200, { ok: true }, { 'Set-Cookie': clearMemberCookie() });
}
