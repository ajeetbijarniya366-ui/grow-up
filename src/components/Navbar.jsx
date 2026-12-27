import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Send, Sparkles, X } from 'lucide-react';
import { NAV_LINKS } from '../config/site.js';
import { useContent } from '../context/ContentContext.jsx';
import Logo from './Logo.jsx';

export default function Navbar() {
  const { content } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.scrollPaddingTop = content.announcement?.enabled ? '7.5rem' : '5.5rem';
  }, [content.announcement?.enabled]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavigate = useCallback((event, href) => {
    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();

    // Unlock scroll immediately before closing the mobile menu
    document.body.style.overflow = '';
    setMenuOpen(false);

    if (window.history?.pushState) window.history.pushState(null, '', href);
    setActive(href);

    // Wait for the mobile menu collapse animation to finish, then scroll
    const delay = menuRef.current ? 260 : 0;
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, delay);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-navy-950/90 shadow-[0_14px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {content.announcement?.enabled && content.announcement?.text && (
        <div className="border-b border-gold-400/15 bg-gold-400/[0.08] px-4 py-2 text-center text-[11px] font-semibold text-gold-200 sm:text-xs">
          <span className="inline-flex items-center justify-center gap-2">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold-400" />
            {content.announcement.text}
          </span>
        </div>
      )}

      <div className="section-container flex h-[72px] items-center justify-between gap-4 lg:h-20">
        <a
          href="#home"
          className="shrink-0"
          aria-label="GROW UP — Home"
          onClick={(event) => handleNavigate(event, '#home')}
        >
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => handleNavigate(event, link.href)}
              className={`relative rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                active === link.href
                  ? 'text-gold-300'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.label}
              {active === link.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gold-400"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={content.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen gold-pulse group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-gold-600 via-gold-400 to-gold-300 px-5 py-2.5 text-[13px] font-extrabold text-navy-950 ring-1 ring-inset ring-white/30 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Send className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            <span className="relative z-10">Join Telegram</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-gold-400/50 lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/10 bg-navy-950/98 backdrop-blur-xl lg:hidden"
          >
            <nav className="section-container flex flex-col py-4" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={(event) => handleNavigate(event, link.href)}
                  className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
                    active === link.href ? 'text-gold-300' : 'text-slate-200'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href={content.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn-sheen gold-pulse mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-600 via-gold-400 to-gold-300 px-5 py-3.5 text-sm font-extrabold text-navy-950"
              >
                <Send className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
                <span className="relative z-10">Join Telegram</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
