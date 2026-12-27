import {
  isAuthenticated,
  isBackendConfigured,
  readContent,
  sanitizeContent,
  sendJson,
  writeContent,
} from '../lib/backend.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const content = await readContent();
      return sendJson(res, 200, { ok: true, content, configured: isBackendConfigured() });
    } catch (error) {
      return sendJson(res, 200, {
        ok: false,
        content: {},
        configured: isBackendConfigured(),
        error: error.message,
      });
    }
  }

  if (req.method === 'PUT') {
    if (!isAuthenticated(req)) {
      return sendJson(res, 401, { ok: false, error: 'Admin login required.' });
    }
    const content = sanitizeContent(req.body);
    if (!content) {
      return sendJson(res, 400, { ok: false, error: 'Invalid content payload.' });
    }
    try {
      await writeContent(content);
      return sendJson(res, 200, { ok: true });
    } catch (error) {
      return sendJson(res, 502, { ok: false, error: error.message });
    }
  }

  return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
}
