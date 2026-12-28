import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { STORAGE_KEY } from '../config/admin.js';
import { DEFAULT_CONTENT, PUBLISHED_SNAPSHOT } from '../data/defaultContent.js';

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function mergeContent(base, override) {
  if (!isPlainObject(override)) return base;
  const merged = { ...base, ...override };
  if (isPlainObject(base.announcement) || isPlainObject(override.announcement)) {
    merged.announcement = { ...(base.announcement || {}), ...(override.announcement || {}) };
  }
  return merged;
}

function loadCachedContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONTENT;
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return DEFAULT_CONTENT;
    if (parsed._publishedSnapshot && parsed._publishedSnapshot !== PUBLISHED_SNAPSHOT) {
      return DEFAULT_CONTENT;
    }
    const { _publishedSnapshot, ...rest } = parsed;
    return mergeContent(DEFAULT_CONTENT, rest);
  } catch {
    return DEFAULT_CONTENT;
  }
}

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [content, setContent] = useState(loadCachedContent);
  const [status, setStatus] = useState('loading'); // loading | live | saving | error | local
  const [backendConfigured, setBackendConfigured] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [revision, setRevision] = useState(0);
  const contentRef = useRef(content);
  useEffect(() => {
    contentRef.current = content;
  }, [content]);

  const revisionRef = useRef(revision);
  useEffect(() => {
    revisionRef.current = revision;
  }, [revision]);

  // Load the shared live content from the backend and keep it in sync.
  // Admin edits are never overwritten while the admin is working (revision > 0).
  useEffect(() => {
    let active = true;

    const refresh = async (initial = false) => {
      if (!active) return;
      if (!initial && (revisionRef.current > 0 || window.location.pathname === '/admin')) return;
      try {
        const response = await fetch('/api/content', { cache: 'no-store' });
        const data = await response.json();
        if (!active) return;
        setBackendConfigured(Boolean(data.configured));
        if (data.ok && isPlainObject(data.content) && Object.keys(data.content).length > 0) {
          const incoming = mergeContent(DEFAULT_CONTENT, data.content);
          setContent((prev) =>
            JSON.stringify(prev) === JSON.stringify(incoming) ? prev : incoming
          );
          setStatus('live');
        } else if (initial) {
          setStatus('local');
        }
      } catch {
        if (initial && active) setStatus('local');
      }
    };

    refresh(true);
    const timer = window.setInterval(() => refresh(false), 20_000);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') refresh(false);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      active = false;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Offline browser cache.
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...content, _publishedSnapshot: PUBLISHED_SNAPSHOT })
      );
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, [content]);

  const saveContent = useCallback((next) => {
    setContent(next);
    setRevision((r) => r + 1);
  }, []);

  const setField = useCallback((key, value) => {
    setContent((prev) => ({ ...prev, [key]: value }));
    setRevision((r) => r + 1);
  }, []);

  const setNested = useCallback((key, patch) => {
    setContent((prev) => ({ ...prev, [key]: { ...(prev[key] || {}), ...patch } }));
    setRevision((r) => r + 1);
  }, []);

  const resetContent = useCallback(() => {
    setContent(DEFAULT_CONTENT);
    setRevision((r) => r + 1);
  }, []);

  const publishContent = useCallback(async (payload) => {
    setStatus('saving');
    try {
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload ?? contentRef.current),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        throw new Error(data.error || `Publish failed (${response.status})`);
      }
      setStatus('live');
      setLastSaved(new Date());
      setRevision(0);
      return { ok: true };
    } catch (error) {
      setStatus('error');
      return { ok: false, error: error.message };
    }
  }, []);

  const value = useMemo(
    () => ({
      content,
      status,
      backendConfigured,
      lastSaved,
      revision,
      saveContent,
      setField,
      setNested,
      resetContent,
      publishContent,
    }),
    [
      content,
      status,
      backendConfigured,
      lastSaved,
      revision,
      saveContent,
      setField,
      setNested,
      resetContent,
      publishContent,
    ]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used inside ContentProvider');
  return ctx;
}
