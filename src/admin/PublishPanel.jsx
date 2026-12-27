import { useState } from 'react';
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
import { useContent } from '../context/ContentContext.jsx';
import { DEFAULT_CONTENT } from '../data/defaultContent.js';
import { ADMIN_INPUT_CLASS } from './AdminFields.jsx';

const isPlainObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);

export default function PublishPanel({ notify }) {
  const { content, status, backendConfigured, lastSaved, saveContent, resetContent, publishContent } = useContent();
  const [jsonText, setJsonText] = useState('');
  const [importOpen, setImportOpen] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const json = JSON.stringify(content, null, 2);

  const handleDownload = () => {
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'growup-content-backup.json';
    link.click();
    URL.revokeObjectURL(url);
    notify('Backup JSON downloaded.');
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
      notify('Content imported — syncing to live site...');
    } catch (error) {
      notify(`Import failed: ${error.message}`, 'error');
    }
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!isPlainObject(parsed)) throw new Error('Expected a JSON object.');
      saveContent({ ...DEFAULT_CONTENT, ...parsed });
      notify(`Imported ${file.name} — syncing to live site...`);
    } catch (error) {
      notify(`Import failed: ${error.message}`, 'error');
    }
    event.target.value = '';
  };

  const handlePublish = async () => {
    setPublishing(true);
    const result = await publishContent();
    setPublishing(false);
    if (result.ok) notify('Published! Your changes are live for every visitor.');
    else notify(`Publish failed: ${result.error}`, 'error');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold text-white">Live Backend &amp; Backup</h2>
        <p className="mt-1 text-sm text-slate-400">
          Your content is stored in a secure cloud backend. Every edit syncs automatically — no code,
          no redeploy, no extra steps.
        </p>
      </div>

      <div className="surface-card rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-400/12 text-mint-400">
            <CheckCircle2 className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-base font-bold text-white">
              {backendConfigured ? 'Dynamic backend connected' : 'Backend not configured'}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              {backendConfigured
                ? 'All visitors read content from the same live backend. Login is verified on the server with an HttpOnly session cookie.'
                : 'Environment variables are missing on Vercel. Changes are currently saved only in this browser.'}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Status: <span className="font-semibold text-gold-300">{status}</span>
              {lastSaved && ` · Last synced ${lastSaved.toLocaleTimeString()}`}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handlePublish}
            disabled={publishing}
            className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-sm font-extrabold text-navy-950 transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            {publishing ? <Loader2 className="h-4 w-4 animate-spin" /> : <CloudUpload className="h-4 w-4" />}
            {publishing ? 'Publishing...' : 'Sync to Live Site Now'}
          </button>
          <a
            href="https://grow-up-five-dun.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-bold text-white transition hover:border-gold-400/50"
          >
            <ExternalLink className="h-4 w-4 text-gold-400" />
            View Live Site
          </a>
        </div>
      </div>

      <div className="surface-card rounded-2xl p-6">
        <h3 className="font-display text-base font-bold text-white">Backup &amp; Restore</h3>
        <p className="mt-1 text-sm text-slate-400">
          Download a copy of all your content or import a previously saved backup.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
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
              if (window.confirm('Reset all content back to the original defaults on the live site?')) {
                resetContent();
                notify('Reset to defaults — syncing to live site...');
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
    </div>
  );
}
