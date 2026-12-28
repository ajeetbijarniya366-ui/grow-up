import { useCallback, useEffect, useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { ContentProvider, useContent } from './context/ContentContext.jsx';
import AdminPanel from './admin/AdminPanel.jsx';
import MemberGate from './components/MemberGate.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TickerStrip from './components/TickerStrip.jsx';
import MarketShowcase from './components/MarketShowcase.jsx';
import MarketCategories from './components/MarketCategories.jsx';
import WhatYouWillLearn from './components/WhatYouWillLearn.jsx';
import About from './components/About.jsx';
import LearningModules from './components/LearningModules.jsx';
import LiveSessions from './components/LiveSessions.jsx';
import LatestUpdates from './components/LatestUpdates.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import TelegramCTA from './components/TelegramCTA.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import RiskDisclaimer from './components/RiskDisclaimer.jsx';
import Footer from './components/Footer.jsx';

function isAdminRoute() {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/admin' || window.location.hash === '#admin';
}

function LandingPage({ member, onLogout }) {
  const { content } = useContent();

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero member={member} />
        <TickerStrip />
        <MarketShowcase />
        <MarketCategories />
        <WhatYouWillLearn />
        <About />
        <LearningModules />
        <LiveSessions />
        <LatestUpdates />
        <HowItWorks />
        <TelegramCTA />
        <FAQ />
        <Contact />
        <RiskDisclaimer />
      </main>

      <Footer member={member} onLogout={onLogout} />

      {/* Mobile quick-action CTA */}
      <a
        href={content.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join GROW UP Telegram community"
        className="btn-sheen gold-pulse fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-300 px-4 py-3 text-xs font-extrabold text-navy-950 ring-1 ring-inset ring-white/30 transition active:scale-95 sm:hidden"
      >
        <Send className="relative z-10 h-3.5 w-3.5" />
        <span className="relative z-10">Join Telegram</span>
      </a>
    </div>
  );
}

function AppShell() {
  const [admin, setAdmin] = useState(isAdminRoute);
  const [member, setMember] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(!isAdminRoute());
  const [startFresh] = useState(
    () => new URLSearchParams(window.location.search).has('start')
  );

  useEffect(() => {
    const onRouteChange = () => {
      setAdmin(isAdminRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  useEffect(() => {
    if (admin) return undefined;
    let active = true;

    const init = async () => {
      if (startFresh) {
        await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
        const url = new URL(window.location.href);
        url.searchParams.delete('start');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
      try {
        const response = await fetch('/api/auth/me', { cache: 'no-store' });
        const data = await response.json();
        if (active) setMember(!startFresh && data.authenticated ? data.user : null);
      } catch {
        if (active) setMember(null);
      } finally {
        if (active) setCheckingAuth(false);
      }
    };

    init();
    return () => {
      active = false;
    };
  }, [admin, startFresh]);

  const handleLogout = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setMember(null);
    window.scrollTo({ top: 0 });
  }, []);

  if (admin) return <AdminPanel />;

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950">
        <Loader2 className="h-7 w-7 animate-spin text-gold-400" />
      </div>
    );
  }

  if (!member) return <MemberGate onAuthenticated={setMember} initialMode={startFresh ? 'signup' : 'login'} />;

  return <LandingPage member={member} onLogout={handleLogout} />;
}

export default function App() {
  return (
    <ContentProvider>
      <AppShell />
    </ContentProvider>
  );
}
