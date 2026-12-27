import { isBackendConfigured, readSession, sendJson } from '../../lib/backend.js';

export default function handler(req, res) {
  const session = readSession(req, 'growup_member_session');
  return sendJson(res, 200, {
    authenticated: Boolean(session),
    configured: isBackendConfigured(),
    user: session
      ? { id: session.sub, name: session.name, email: session.email }
      : null,
  });
}
