import { motion } from 'framer-motion';
import { ArrowDown, GraduationCap, Send, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import useLiveStats from '../hooks/useLiveStats.js';
import Button from './ui/Button.jsx';
import MarketChartIllustration from './MarketChartIllustration.jsx';

const HIGHLIGHTS = [
  { icon: GraduationCap, label: 'Beginner Friendly' },
  { icon: TrendingUp, label: 'NIFTY & BANK NIFTY' },
  { icon: ShieldCheck, label: 'Education First' },
];

export default function Hero({ member }) {
  const { content } = useContent();
  const stats = useLiveStats();

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 animate-drift rounded-full bg-gold-500/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute top-40 -right-40 h-[420px] w-[420px] animate-drift rounded-full bg-mint-500/[0.07] blur-[110px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950 to-transparent" />

      <div className="section-container relative grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
        {/* Copy */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold-400/30 bg-gold-400/[0.08] px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-gold-300 uppercase"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-400" />
            {member
              ? `Welcome back, ${member.name?.split(' ')[0] || 'Learner'} 👋`
              : 'Structured Stock Market Education'}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.1rem,7.2vw,4rem)] font-extrabold leading-[1.08] text-white"
          >
            LEARN THE MARKET.{' '}
            <span className="text-gradient-gold">GROW WITH CONFIDENCE.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {content.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              href={content.telegramUrl}
              external
              variant="gold"
              size="lg"
              icon={Send}
              showIcon
              className="w-full sm:w-auto"
            >
              Join Our Telegram Community
            </Button>
            <Button
              href="#learning"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              Explore Learning
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-5 flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-mint-400/25 bg-mint-400/10 px-3 py-1.5 text-[11px] font-bold text-mint-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint-400" />
              {Math.max(1, stats.members)}+ learners
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-bold text-slate-300">
              {stats.sessions || content.sessions?.length || 0} live sessions
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-bold text-slate-300">
              {content.updates?.length || 0} fresh notes
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6"
          >
            {HIGHLIGHTS.map(({ icon: ItemIcon, label }) => (
              <div key={label} className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-mint-400/12 text-mint-400">
                  <ItemIcon className="h-3.5 w-3.5" />
                </span>
                {label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual */}
        <div className="relative">
          <MarketChartIllustration />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#categories"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        aria-label="Scroll to market categories"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-bold tracking-[0.22em] text-slate-500 uppercase transition hover:text-gold-300 lg:inline-flex"
      >
        Explore <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </motion.a>
    </section>
  );
}
