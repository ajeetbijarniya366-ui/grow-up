import { isBackendConfigured, readContent, readGistMeta, readUsers, sendJson } from '../lib/backend.js';

export default async function handler(req, res) {
  try {
    const [users, content, meta] = await Promise.all([
      readUsers().catch(() => []),
      readContent().catch(() => ({})),
      readGistMeta().catch(() => null),
    ]);

    return sendJson(res, 200, {
      ok: true,
      members: users.length,
      modules: Array.isArray(content.modules) ? content.modules.length : 0,
      sessions: Array.isArray(content.sessions) ? content.sessions.length : 0,
      updates: Array.isArray(content.updates) ? content.updates.length : 0,
      lastUpdated: meta?.updatedAt || null,
      configured: isBackendConfigured(),
    });
  } catch (error) {
    return sendJson(res, 200, {
      ok: false,
      members: 0,
      modules: 0,
      sessions: 0,
      updates: 0,
      lastUpdated: null,
      configured: isBackendConfigured(),
      error: error.message,
    });
  }
}
