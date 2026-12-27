import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEY } from '../config/admin.js';
import { DEFAULT_CONTENT, PUBLISHED_SNAPSHOT } from '../data/defaultContent.js';

export { DEFAULT_CONTENT } from '../data/defaultContent.js';

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

/** Shallow merge for top-level fields, deep merge for the announcement object. */
function mergeContent(base, override) {
  if (!isPlainObject(override)) return base;
  const merged = { ...base, ...override };
  if (isPlainObject(base.announcement) || isPlainObject(override.announcement)) {
    merged.announcement = { ...(base.announcement || {}), ...(override.announcement || {}) };
  }
  return merged;
}

function loadContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONTENT;
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return DEFAULT_CONTENT;

    // When fresh content is published to the repo, let the published version win
    // over stale browser-local edits.
    if (parsed._publishedSnapshot && parsed._publishedSnapshot !== PUBLISHED_SNAPSHOT) {
      localStorage.removeItem(STORAGE_KEY);
      return DEFAULT_CONTENT;
    }

    const { _publishedSnapshot, ...localOverrides } = parsed;
    return mergeContent(DEFAULT_CONTENT, localOverrides);
  } catch {
    return DEFAULT_CONTENT;
  }
}

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [content, setContent] = useState(loadContent);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...content, _publishedSnapshot: PUBLISHED_SNAPSHOT }));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, [content]);

  const saveContent = useCallback((next) => {
    setContent(next);
  }, []);

  const setField = useCallback((key, value) => {
    setContent((prev) => ({ ...prev, [key]: value }));
  }, []);

  const setNested = useCallback((key, patch) => {
    setContent((prev) => ({ ...prev, [key]: { ...(prev[key] || {}), ...patch } }));
  }, []);

  const resetContent = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setContent(DEFAULT_CONTENT);
  }, []);

  const value = useMemo(
    () => ({ content, saveContent, setField, setNested, resetContent }),
    [content, saveContent, setField, setNested, resetContent]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used inside ContentProvider');
  return ctx;
}
