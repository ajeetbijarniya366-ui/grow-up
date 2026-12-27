import { motion } from 'framer-motion';
import { ArrowUpRight, Send, Sparkles } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import Reveal from './ui/Reveal.jsx';

export default function TelegramCTA() {
  const { content } = useContent();

  return (
    <section id="community" className="relative py-20 sm:py-24 lg:py-28">
      <div className="section-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-gold-300 via-gold-400 to-gold-500 px-6 py-14 text-navy-950 shadow-[0_30px_90px_-30px_rgba(245,185,33,0.55)] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            {/* Decorative layers */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.14] grid-lines" />
            <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/50 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-navy-950/15 blur-[70px]" />

            {/* Rising chart motif */}
            <svg
              viewBox="0 0 400 160"
              className="pointer-events-none absolute right-0 bottom-0 hidden h-44 w-96 opacity-20 md:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M0 145 C50 138 75 112 120 118 S185 90 225 72 S300 80 340 40 S380 26 400 15"
                stroke="#12102B"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path d="M345 15 H400 V70" stroke="#12102B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            <div className="relative mx-auto max-w-3xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-navy-950/20 bg-navy-950/10 px-4 py-1.5 text-[11px] font-extrabold tracking-[0.18em] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                GROW UP Community
              </div>

              <h2 className="font-display text-3xl font-extrabold leading-[1.12] sm:text-4xl lg:text-5xl">
                {content.telegramCtaTitle}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base font-semibold text-navy-950/80 sm:text-lg">
                {content.telegramCtaDescription}
              </p>

              <motion.a
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={content.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen group mt-9 inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-navy-950 px-7 py-4 text-sm font-extrabold tracking-wide text-gold-300 shadow-[0_18px_40px_-14px_rgba(7,17,36,0.75)] ring-1 ring-gold-300/20 transition hover:bg-navy-900 hover:shadow-[0_22px_48px_-12px_rgba(7,17,36,0.9)]"
              >
                <Send className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                <span className="relative z-10">JOIN TELEGRAM CHANNEL</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.a>

              <p className="mt-5 text-xs font-semibold text-navy-950/65">
                Educational insights · Live learning sessions · Beginner friendly
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
