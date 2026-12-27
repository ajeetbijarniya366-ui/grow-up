import { isAuthenticated, isBackendConfigured, sendJson } from '../lib/backend.js';

export default function handler(req, res) {
  return sendJson(res, 200, {
    authenticated: isAuthenticated(req),
    configured: isBackendConfigured(),
  });
}
