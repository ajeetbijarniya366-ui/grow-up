import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CloudUpload,
  Copy,
  Download,
  ExternalLink,
  FileJson,
  Loader2,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { GITHUB_DEFAULTS, GITHUB_SETTINGS_KEY } from '../config/admin.js';
import { DEFAULT_CONTENT, useContent } from '../context/ContentContext.jsx';
import { ADMIN_INPUT_CLASS } from './AdminFields.jsx';

function loadGithubSettings() {
  try {
    const raw = localStorage.getItem(GITHUB_SETTINGS_KEY);
    return { ...GITHUB_DEFAULTS, token: '', ...(raw ? JSON.parse(raw) : {}) };
  } catch {
    return { ...GITHUB_DEFAULTS, token: '' };
  }
}

function toBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

const isPlainObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);

export default function PublishPanel({ notify }) {
  const { content, saveContent, resetContent } = useContent();
  const [jsonText, setJsonText] = useState('');
  const [importOpen, setImportOpen] = useState(false);
  const [gh, setGh] = useState(loadGithubSettings);
  const [publishing, setPublishing] = useState(false);
  const [publishResult, setPublishResult] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        GITHUB_SETTINGS_KEY,
        JSON.stringify({ ...gh, token: gh.token.trim() })
      );
    } catch {
      // Ignore storage errors
    }
  }, [gh]);

  const json = JSON.stringify(content, null, 2);

  const handleDownload = () => {
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'admin-content.json';
    link.click();
    URL.revokeObjectURL(url);
    notify('admin-content.json downloaded.');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(json);
      notify('Content JSON copied to clipboard.');
    } catch {
      setJsonText(json);
      setImportOpen(true);
      notify('Copy unavailable — select the JSON below to copy it.');
    }
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!isPlainObject(parsed)) throw new Error('Expected a JSON object.');
      saveContent({ ...DEFAULT_CONTENT, ...parsed });
      setImportOpen(false);
      setJsonText('');
      notify('Content imported successfully.');
    } catch (error) {
      notify(`Import failed: ${error.message}`, 'error');
    }
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!isPlainObject(parsed)) throw new Error('Expected a JSON object.');
      saveContent({ ...DEFAULT_CONTENT, ...parsed });
      notify(`Imported ${file.name}.`);
    } catch (error) {
      notify(`Import failed: ${error.message}`, 'error');
    }
    event.target.value = '';
  };

  const handlePublish = async (event) => {
    event.preventDefault();
    const token = gh.token.trim();
    if (!token) {
      notify('Add a GitHub Personal Access Token first.', 'error');
      return;
    }

    setPublishing(true);
    setPublishResult(null);
    try {
      const owner = gh.owner.trim();
      const repo = gh.repo.trim();
      const branch = gh.branch.trim();
      const filePath = GITHUB_DEFAULTS.filePath;
      const apiBase = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`;
      const headers = {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      };

      let sha;
      const existing = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, { headers });
      if (existing.ok) {
        const data = await existing.json();
        sha = data.sha;
      } else if (existing.status !== 404) {
        const err = await existing.json().catch(() => ({}));
        throw new Error(err.message || `GitHub returned ${existing.status}`);
      }

      const response = await fetch(apiBase, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: 'Update GROW UP content from admin panel',
          content: toBase64(json),
          branch,
          ...(sha ? { sha } : {}),
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || `Publish failed (${response.status})`);
      }

      setPublishResult({
        commitUrl: result.commit?.html_url,
        contentUrl: result.content?.html_url,
      });
      notify('Published! Vercel will redeploy your site in ~1 minute.');
    } catch (error) {
      notify(`Publish failed: ${error.message}`, 'error');
    } finally {
      setPublishing(false);
    }
  };

  const updateGh = (key, value) => setGh((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold text-white">Publish &amp; Backup</h2>
        <p className="mt-1 text-sm text-slate-400">
          Changes save instantly in this browser. Use the options below to back them up or make them
          live for every visitor.
        </p>
      </div>

      <div className="surface-card rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-400/12 text-mint-400">
            <CheckCircle2 className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-white">Saved automatically</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              Everything you add or edit is stored locally right away. To show your changes to
              everyone on <span className="text-gold-300">grow-up-five-dun.vercel.app</span>, publish
              them below — this updates <code className="text-gold-300">src/data/admin-content.json</code>{' '}
              in GitHub and Vercel auto-deploys.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-white transition hover:border-gold-400/50"
          >
            <Download className="h-4 w-4 text-gold-400" />
            Download JSON
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-white transition hover:border-gold-400/50"
          >
            <Copy className="h-4 w-4 text-gold-400" />
            Copy JSON
          </button>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-white transition hover:border-gold-400/50">
            <Upload className="h-4 w-4 text-gold-400" />
            Import JSON File
            <input type="file" accept="application/json,.json" onChange={handleFile} className="hidden" />
          </label>
          <button
            type="button"
            onClick={() => setImportOpen((open) => !open)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-white transition hover:border-gold-400/50"
          >
            <FileJson className="h-4 w-4 text-gold-400" />
            Paste JSON
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all content back to the original defaults?')) {
                resetContent();
                notify('Content reset to defaults.');
              }
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-400/25 bg-rose-400/[0.07] px-4 py-2.5 text-sm font-bold text-rose-300 transition hover:bg-rose-400/15"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Defaults
          </button>
        </div>

        {importOpen && (
          <div className="mt-5 space-y-3 border-t border-white/10 pt-5">
            <p className="text-xs font-semibold text-slate-400">
              Paste exported JSON below and click Import.
            </p>
            <textarea
              rows={8}
              value={jsonText}
              onChange={(event) => setJsonText(event.target.value)}
              placeholder='{"telegramUrl": "...", "modules": [...]}'
              className={`${ADMIN_INPUT_CLASS} font-mono text-xs`}
            />
            <button
              type="button"
              onClick={handleImport}
              className="rounded-xl bg-gold-400 px-5 py-2.5 text-sm font-extrabold text-navy-950"
            >
              Import Content
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handlePublish} className="surface-card rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-400/12 text-gold-300">
            <CloudUpload className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-white">One-Click Publish to GitHub</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              Create a{' '}
              <a
                href="https://github.com/settings/personal-access-tokens/new"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-300 underline decoration-gold-400/40 underline-offset-2"
              >
                fine-grained GitHub token
              </a>{' '}
              with <strong className="text-slate-200">Contents: Read and write</strong> permission for
              the <code className="text-gold-300">grow-up</code> repository, then paste it here.
              Your token stays only in this browser and is sent only to api.github.com.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <div className="sm:col-span-3">
            <label className="mb-1.5 block text-[11px] font-bold tracking-wide text-slate-300 uppercase">
              GitHub Personal Access Token *
            </label>
            <input
              type="password"
              autoComplete="off"
              value={gh.token}
              onChange={(event) => updateGh('token', event.target.value)}
              placeholder="github_pat_..."
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-bold tracking-wide text-slate-300 uppercase">Owner</label>
            <input value={gh.owner} onChange={(event) => updateGh('owner', event.target.value)} className={ADMIN_INPUT_CLASS} />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-bold tracking-wide text-slate-300 uppercase">Repo</label>
            <input value={gh.repo} onChange={(event) => updateGh('repo', event.target.value)} className={ADMIN_INPUT_CLASS} />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-bold tracking-wide text-slate-300 uppercase">Branch</label>
            <input value={gh.branch} onChange={(event) => updateGh('branch', event.target.value)} className={ADMIN_INPUT_CLASS} />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={publishing}
            className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-sm font-extrabold text-navy-950 transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            {publishing ? <Loader2 className="h-4 w-4 animate-spin" /> : <CloudUpload className="h-4 w-4" />}
            {publishing ? 'Publishing...' : 'Publish Changes Now'}
          </button>
          <a
            href="https://grow-up-five-dun.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition hover:text-gold-300"
          >
            View live site
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {publishResult && (
          <div className="mt-5 rounded-xl border border-mint-400/30 bg-mint-400/[0.08] p-4 text-sm text-mint-200">
            <p className="font-bold">Published successfully! Vercel is redeploying now.</p>
            <div className="mt-2 flex flex-wrap gap-4 text-xs">
              {publishResult.commitUrl && (
                <a href={publishResult.commitUrl} target="_blank" rel="noopener noreferrer" className="underline">
                  View GitHub commit
                </a>
              )}
              {publishResult.contentUrl && (
                <a href={publishResult.contentUrl} target="_blank" rel="noopener noreferrer" className="underline">
                  View admin-content.json
                </a>
              )}
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
