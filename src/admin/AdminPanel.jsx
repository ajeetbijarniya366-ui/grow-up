import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileJson,
  LayoutDashboard,
  ListChecks,
  Lock,
  LogOut,
  MessageCircleQuestion,
  Radio,
  Send,
  Settings,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { ADMIN_PASSCODE, SESSION_KEY } from '../config/admin.js';
import { useContent } from '../context/ContentContext.jsx';
import Logo from '../components/Logo.jsx';
import CollectionEditor from './CollectionEditor.jsx';
import OutcomesEditor from './OutcomesEditor.jsx';
import PublishPanel from './PublishPanel.jsx';
import SettingsEditor from './SettingsEditor.jsx';
import { COLLECTIONS } from './schemas.js';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'settings', label: 'Site Settings', icon: Settings },
  { id: 'modules', label: 'Learning Modules', icon: BookOpen },
  { id: 'sessions', label: 'Live Sessions', icon: CalendarDays },
  { id: 'outcomes', label: 'What You Learn', icon: ListChecks },
  { id: 'categories', label: 'Market Categories', icon: TrendingUp },
  { id: 'faqs', label: 'FAQs', icon: MessageCircleQuestion },
  { id: 'ticker', label: 'Ticker Strip', icon: Radio },
  { id: 'publish', label: 'Publish & Backup', icon: FileJson },
];

function LoginScreen({ onUnlock }) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      sessionStorage.setItem(SESSION_KEY, 'unlocked');
      onUnlock();
    } else {
      setError('Incorrect passcode. Please try again.');
      setPasscode('');
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-950 px-5 py-12">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-gold-500/[0.09] blur-[110px]" />

      <div className="surface-card relative w-full max-w-md rounded-3xl p-8 sm:p-10">
        <div className="flex flex-col items-center text-center">
          <Logo />
          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1.5 text-[10px] font-extrabold tracking-[0.18em] text-gold-300 uppercase">
            <Lock className="h-3 w-3" />
            Admin Access
          </span>
          <h1 className="mt-5 font-display text-2xl font-extrabold text-white">GROW UP Admin Panel</h1>
          <p className="mt-2 text-sm text-slate-400">
            Add, edit and publish your website content anytime.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
          <div>
            <label htmlFor="admin-passcode" className="mb-2 block text-[11px] font-bold tracking-wide text-slate-300 uppercase">
              Admin Passcode
            </label>
            <input
              id="admin-passcode"
              type="password"
              autoFocus
              value={passcode}
              onChange={(event) => {
                setPasscode(event.target.value);
                setError('');
              }}
              placeholder="Enter passcode"
              className="w-full rounded-xl border border-white/12 bg-navy-950/75 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-gold-400/70 focus:outline-none"
            />
            {error && <p className="mt-2 text-xs text-rose-300">{error}</p>}
          </div>
          <button
            type="submit"
            className="btn-sheen w-full rounded-xl bg-gradient-to-r from-gold-600 via-gold-400 to-gold-300 py-3.5 text-sm font-extrabold text-navy-950 transition hover:-translate-y-0.5"
          >
            Unlock Admin Panel
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-xs">
          <span className="text-slate-500">Set VITE_ADMIN_PASSCODE in Vercel to change it</span>
          <a href="/" className="font-semibold text-gold-300 hover:text-gold-200">
            ← Website
          </a>
        </div>
      </div>
    </div>
  );
}

function Overview({ onSelectTab, notify }) {
  const { content } = useContent();
  const counts = {
    modules: content.modules?.length ?? 0,
    sessions: content.sessions?.length ?? 0,
    outcomes: content.outcomes?.length ?? 0,
    categories: content.categories?.length ?? 0,
    faqs: content.faqs?.length ?? 0,
    ticker: content.ticker?.length ?? 0,
  };

  const cards = [
    { tab: 'modules', label: 'Learning Modules', count: counts.modules, icon: BookOpen, accent: 'text-gold-300 bg-gold-400/12' },
    { tab: 'sessions', label: 'Live Sessions', count: counts.sessions, icon: CalendarDays, accent: 'text-mint-400 bg-mint-400/12' },
    { tab: 'outcomes', label: 'Learning Outcomes', count: counts.outcomes, icon: ListChecks, accent: 'text-sky-300 bg-sky-400/12' },
    { tab: 'categories', label: 'Market Categories', count: counts.categories, icon: TrendingUp, accent: 'text-gold-300 bg-gold-400/12' },
    { tab: 'faqs', label: 'FAQs', count: counts.faqs, icon: MessageCircleQuestion, accent: 'text-mint-400 bg-mint-400/12' },
    { tab: 'ticker', label: 'Ticker Items', count: counts.ticker, icon: Radio, accent: 'text-sky-300 bg-sky-400/12' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold text-white">Welcome back 👋</h2>
        <p className="mt-1 text-sm text-slate-400">
          Manage everything on your GROW UP website from one place. Pick a section to add or edit content.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ tab, label, count, icon: Icon, accent }) => (
          <button
            key={tab}
            type="button"
            onClick={() => onSelectTab(tab)}
            className="surface-card surface-card-hover group flex items-center justify-between rounded-2xl p-5 text-left"
          >
            <div className="flex items-center gap-4">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-white">{label}</p>
                <p className="mt-0.5 text-xs text-slate-400">{count} item{count === 1 ? '' : 's'}</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-gold-300" />
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="surface-card rounded-2xl p-6">
          <div className="flex items-center gap-2 text-gold-300">
            <Sparkles className="h-4 w-4" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wide">Quick Links</h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gold-400 px-4 py-2.5 text-xs font-extrabold text-navy-950 transition hover:bg-gold-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Website
            </a>
            <button
              type="button"
              onClick={() => onSelectTab('publish')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:border-gold-400/50"
            >
              <Send className="h-3.5 w-3.5 text-gold-400" />
              Publish to Live Site
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('settings')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:border-gold-400/50"
            >
              <Settings className="h-3.5 w-3.5 text-gold-400" />
              Change Telegram Link
            </button>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <div className="flex items-center gap-2 text-mint-400">
            <ShieldAlert className="h-4 w-4" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wide">How publishing works</h3>
          </div>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-slate-400">
            <li>1. Edit anything here — changes save instantly in this browser.</li>
            <li>2. Open <strong className="text-slate-200">Publish &amp; Backup</strong> to publish to GitHub with your token.</li>
            <li>3. Vercel auto-deploys in ~1 minute and your updates go live for everyone.</li>
          </ol>
          <button
            type="button"
            onClick={() => notify('Tip: You can also download a JSON backup anytime in Publish & Backup.')}
            className="mt-3 text-xs font-semibold text-gold-300 hover:underline"
          >
            Need a backup? →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminPanel() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(SESSION_KEY) === 'unlocked');
  const [tab, setTab] = useState('overview');
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, tone = 'success') => {
    setToast({ message, tone, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleSelectTab = (nextTab) => {
    setTab(nextTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!unlocked) return <LoginScreen onUnlock={() => setUnlocked(true)} />;

  const activeCollection = COLLECTIONS.find((collection) => collection.key === tab);

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-950/95 backdrop-blur-xl">
        <div className="section-container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="/" aria-label="GROW UP Home" className="shrink-0">
              <Logo />
            </a>
            <span className="hidden h-6 w-px bg-white/15 sm:block" />
            <span className="hidden text-xs font-extrabold tracking-[0.16em] text-gold-300 uppercase sm:block">
              Admin Panel
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-bold text-slate-200 transition hover:border-gold-400/50 hover:text-gold-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Site
            </a>
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem(SESSION_KEY);
                setUnlocked(false);
              }}
              title="Lock admin panel"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-bold text-slate-300 transition hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </div>
      </header>

      <div className="section-container grid gap-8 py-8 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" aria-label="Admin sections">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTab(id)}
                className={`inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition lg:w-full ${
                  tab === id
                    ? 'border border-gold-400/35 bg-gold-400/12 text-gold-300'
                    : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap">{label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 pb-16">
          {tab === 'overview' && <Overview onSelectTab={handleSelectTab} notify={notify} />}
          {tab === 'settings' && <SettingsEditor notify={notify} />}
          {tab === 'outcomes' && <OutcomesEditor notify={notify} />}
          {tab === 'publish' && <PublishPanel notify={notify} />}
          {activeCollection && <CollectionEditor key={activeCollection.key} schema={activeCollection} notify={notify} />}
        </main>
      </div>

      {toast && (
        <div
          role="status"
          className={`fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold shadow-2xl backdrop-blur-xl ${
            toast.tone === 'error'
              ? 'border-rose-400/40 bg-rose-950/95 text-rose-200'
              : 'border-mint-400/40 bg-navy-900/95 text-mint-200'
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
