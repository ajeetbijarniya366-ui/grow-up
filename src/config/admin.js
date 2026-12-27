/**
 * Admin access & publishing defaults for this static frontend.
 *
 * ⚠️ IMPORTANT: This is client-side only (no server/database). Anyone with
 * the passcode can edit content stored in their own browser. For real
 * protected multi-user content, connect a backend (e.g. Vercel + Postgres /
 * Supabase / Firebase) with proper authentication.
 *
 * Change DEFAULT_PASSCODE before sharing, or set VITE_ADMIN_PASSCODE in
 * Vercel project environment variables.
 */
export const ADMIN_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || 'growup2026';
export const STORAGE_KEY = 'growup_admin_content_v1';
export const SESSION_KEY = 'growup_admin_session_v1';
export const GITHUB_SETTINGS_KEY = 'growup_admin_github_v1';

/** Default repository used by the one-click "Publish to GitHub" button. */
export const GITHUB_DEFAULTS = {
  owner: 'ajeetbijarniya366-ui',
  repo: 'grow-up',
  branch: 'main',
  filePath: 'src/data/admin-content.json',
};
