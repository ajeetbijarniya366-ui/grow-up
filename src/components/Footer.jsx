import { useState } from 'react';
import { Send } from 'lucide-react';
import { NAV_LINKS } from '../config/site.js';
import { LEGAL_DOCS } from '../data/content.js';
import { useContent } from '../context/ContentContext.jsx';
import Logo from './Logo.jsx';
import Modal from './ui/Modal.jsx';

const LEGAL_LINKS = [
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'terms', label: 'Terms & Conditions' },
  { key: 'risk', label: 'Risk Disclosure' },
];

export default function Footer({ member, onLogout }) {
  const { content } = useContent();
  const [legalDoc, setLegalDoc] = useState(null);
  const doc = legalDoc ? LEGAL_DOCS[legalDoc] : null;

  return (
    <footer className="relative border-t border-white/10 bg-navy-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

      <div className="section-container py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            <a href="#home" aria-label="GROW UP — Home">
              <Logo />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Structured stock market education for curious learners. Understand the market,
              manage risk and grow your knowledge with confidence.
            </p>
            <a
              href={content.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen group mt-6 inline-flex items-center gap-2 overflow-hidden rounded-xl border border-gold-400/35 bg-gold-400/10 px-4 py-2.5 text-xs font-bold text-gold-300 transition hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-400/20"
            >
              <Send className="relative z-10 h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              <span className="relative z-10">Telegram Community</span>
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-xs font-extrabold tracking-[0.2em] text-white uppercase">
              Quick Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-gold-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#updates"
                  className="text-sm font-semibold text-gold-300/90 transition hover:text-gold-200"
                >
                  Latest Updates
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display text-xs font-extrabold tracking-[0.2em] text-white uppercase">
              Legal
            </h3>
            <ul className="mt-5 space-y-3">
              {LEGAL_LINKS.map((link) => (
                <li key={link.key}>
                  <button
                    type="button"
                    onClick={() => setLegalDoc(link.key)}
                    className="text-left text-sm text-slate-400 transition hover:text-gold-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-xs font-extrabold tracking-[0.2em] text-white uppercase">
              Stay Connected
            </h3>
            <p className="mt-5 text-sm text-slate-400">
              Questions about learning resources or sessions?
            </p>
            <a
              href={`mailto:${content.email}`}
              className="mt-3 inline-block break-all text-sm font-semibold text-gold-300 transition hover:text-gold-200"
            >
              {content.email}
            </a>
            <a
              href="/admin"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-gold-300"
            >
              Admin Panel
            </a>
            <p className="mt-5 text-xs leading-relaxed text-slate-500">
              Educational information only. Trading and investing involve risk.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GROW UP. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            {member && (
              <>
                <span className="text-slate-400">
                  Signed in as <span className="font-semibold text-gold-300">{member.name}</span>
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="font-semibold text-slate-400 transition hover:text-gold-300"
                >
                  Log out
                </button>
              </>
            )}
            <a href="/admin" className="font-semibold text-slate-500 transition hover:text-gold-300">
              Admin Panel
            </a>
            <span>Built for learners · Education, not investment advice.</span>
          </div>
        </div>
      </div>

      <Modal
        open={Boolean(doc)}
        onClose={() => setLegalDoc(null)}
        eyebrow="GROW UP"
        title={doc?.title ?? ''}
      >
        {doc && (
          <>
            <p className="mb-6 text-xs font-semibold text-slate-400">{doc.intro}</p>
            {doc.sections.map((section) => (
              <div key={section.heading} className="mb-5 last:mb-0">
                <h4 className="font-display text-sm font-bold text-gold-300">
                  {section.heading}
                </h4>
                <p className="mt-1.5 leading-relaxed text-slate-300">{section.body}</p>
              </div>
            ))}
          </>
        )}
      </Modal>
    </footer>
  );
}
