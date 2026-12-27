/**
 * Admin UI config.
 *
 * Authentication and content persistence are handled server-side by Vercel
 * Functions in /api using these environment variables (set in Vercel):
 *   ADMIN_PASSCODE  - admin login passcode
 *   SESSION_SECRET  - secret for signing the HttpOnly session cookie
 *   GITHUB_TOKEN    - server-only GitHub token with gist access
 *   CONTENT_GIST_ID - secret gist storing live site content
 *
 * localStorage is used only as an offline cache/fallback in the browser.
 */
export const STORAGE_KEY = 'growup_admin_content_cache_v1';
