import { motion } from 'framer-motion';
import { Activity, ArrowUpRight, ShieldCheck, TrendingUp } from 'lucide-react';

const CANDLES = [
  { x: 24, y: 30, h: 34, up: true },
  { x: 44, y: 22, h: 42, up: false },
  { x: 64, y: 34, h: 30, up: true },
  { x: 84, y: 18, h: 46, up: true },
  { x: 104, y: 26, h: 36, up: false },
  { x: 124, y: 14, h: 44, up: true },
  { x: 144, y: 22, h: 38, up: true },
  { x: 164, y: 12, h: 48, up: false },
  { x: 184, y: 18, h: 36, up: true },
  { x: 204, y: 8, h: 44, up: true },
  { x: 224, y: 16, h: 34, up: false },
  { x: 244, y: 6, h: 46, up: true },
  { x: 264, y: 12, h: 38, up: true },
  { x: 284, y: 4, h: 42, up: true },
  { x: 304, y: 10, h: 34, up: false },
  { x: 324, y: 2, h: 44, up: true },
];

function BullIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M5 9c2.5-1 5-1 7 1M27 9c-2.5-1-5-1-7 1" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M10 13c-1-2-3-2.5-4-4M22 13c1-2 3-2.5 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 14c0-3.3 3.1-5 7-5s7 1.7 7 5v4c0 4.4-3.2 8-7 8s-7-3.6-7-8v-4Z" stroke="currentColor" strokeWidth="2" />
      <circle cx="13" cy="16" r="1.1" fill="currentColor" />
      <circle cx="19" cy="16" r="1.1" fill="currentColor" />
      <path d="M13.5 22c1.5 1 3.5 1 5 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BearIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="9" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="23" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M8 16c0-4 3.6-7 8-7s8 3 8 7c0 5-3.5 9-8 9s-8-4-8-9Z" stroke="currentColor" strokeWidth="2" />
      <circle cx="13" cy="15.5" r="1.1" fill="currentColor" />
      <circle cx="19" cy="15.5" r="1.1" fill="currentColor" />
      <path d="M13.5 20.5c1.2-.9 3.8-.9 5 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14.5 22.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function MarketChartIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      {/* Ambient glows */}
      <div className="gold-glow pointer-events-none absolute -top-14 -right-10 h-72 w-72 rounded-full blur-2xl" />
      <div className="mint-glow pointer-events-none absolute -bottom-14 -left-12 h-72 w-72 rounded-full blur-2xl" />

      {/* Main chart terminal */}
      <motion.div
        initial={{ opacity: 0, y: 32, rotateX: 6 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="surface-card relative overflow-hidden rounded-2xl p-4 sm:p-5"
      >
        <img
          src="/images/market-hero.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.09] mix-blend-luminosity"
        />
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />

        {/* Terminal header */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold-400/30 bg-gold-400/10 text-gold-300">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">NIFTY 50 · Concept Chart</p>
              <p className="text-[11px] text-slate-400">Illustrative learning view</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] p-1 text-[10px] font-semibold">
            {['1D', '1W', '1M', '1Y'].map((tf, index) => (
              <span
                key={tf}
                className={`rounded-md px-2.5 py-1 ${
                  index === 2 ? 'bg-gold-400/20 text-gold-300' : 'text-slate-400'
                }`}
              >
                {tf}
              </span>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="relative mt-4">
          <svg viewBox="0 0 640 300" className="h-auto w-full" role="img" aria-label="Illustrative upward stock market chart with moving average line and candlestick detail">
            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F7B733" stopOpacity="0.42" />
                <stop offset="60%" stopColor="#F7B733" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#F7B733" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#DB9514" />
                <stop offset="55%" stopColor="#FFD470" />
                <stop offset="100%" stopColor="#FFF0C2" />
              </linearGradient>
              <filter id="goldBlur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Horizontal guides */}
            {[50, 110, 170, 230, 285].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="640"
                y2={y}
                stroke="rgba(148,176,235,0.11)"
                strokeDasharray="4 7"
              />
            ))}

            {/* Area */}
            <motion.path
              d="M0 265 C35 260 50 235 80 242 S125 225 155 210 S205 200 235 180 S280 185 315 152 S365 150 400 125 S455 118 485 92 S535 100 570 66 S615 55 640 38 L640 300 L0 300 Z"
              fill="url(#areaFill)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
            />

            {/* Moving average style line */}
            <motion.path
              d="M0 285 C50 280 80 265 120 255 S200 235 245 220 S330 205 380 180 S470 160 520 135 S600 110 640 95"
              fill="none"
              stroke="#2DD4BF"
              strokeOpacity="0.75"
              strokeWidth="2"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.8, delay: 0.35, ease: 'easeOut' }}
            />

            {/* Main trend line */}
            <motion.path
              d="M0 265 C35 260 50 235 80 242 S125 225 155 210 S205 200 235 180 S280 185 315 152 S365 150 400 125 S455 118 485 92 S535 100 570 66 S615 55 640 38"
              fill="none"
              stroke="url(#lineStroke)"
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#goldBlur)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* End marker */}
            <circle cx="640" cy="38" r="12" fill="#F7B733" fillOpacity="0.18" />
            <circle cx="640" cy="38" r="5" fill="#FFE7AB" />
          </svg>

          {/* Highlight pill */}
          <div className="animate-float absolute top-4 left-3 flex items-center gap-2 rounded-xl border border-mint-400/30 bg-navy-900/90 px-3 py-2 shadow-xl backdrop-blur-md sm:left-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-mint-400" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint-400" />
            </span>
            <span className="text-[11px] font-bold text-mint-400">Structure &amp; Trend</span>
          </div>

          <div className="absolute right-2 bottom-2 rounded-xl border border-gold-400/25 bg-navy-900/90 px-3 py-2 shadow-xl backdrop-blur-md sm:right-4">
            <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Learning Focus</p>
            <p className="font-display text-xs font-bold text-gold-300">Read · Plan · Review</p>
          </div>
        </div>

        {/* Candlestick strip */}
        <div className="relative mt-2 rounded-xl border border-white/[0.07] bg-navy-950/60 px-2 py-2">
          <div className="flex items-center justify-between px-2 pb-1 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            <span>Price Action · Illustrative Candles</span>
            <span className="text-mint-400">Conceptual</span>
          </div>
          <svg viewBox="0 0 340 68" className="h-14 w-full" aria-hidden="true">
            {CANDLES.map((c, i) => (
              <motion.g
                key={c.x}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + i * 0.04, duration: 0.35 }}
              >
                <line
                  x1={c.x + 4}
                  y1={c.y - 8}
                  x2={c.x + 4}
                  y2={c.y + c.h + 8}
                  stroke={c.up ? '#2DD4BF' : '#F7B733'}
                  strokeWidth="1.4"
                  strokeOpacity="0.75"
                />
                <rect
                  x={c.x}
                  y={c.y}
                  width="8"
                  height={c.h}
                  rx="1.5"
                  fill={c.up ? '#14B8A6' : '#F7B733'}
                  fillOpacity={c.up ? '0.85' : '0.7'}
                />
              </motion.g>
            ))}
          </svg>
        </div>
      </motion.div>

      {/* Floating side cards */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="surface-card absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-xl px-4 py-3 sm:left-0 sm:flex lg:-left-10"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-mint-400/15 text-mint-400">
          <TrendingUp className="h-4 w-4" />
        </div>
        <div>
          <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Bull Perspective</p>
          <p className="font-display text-xs font-bold text-white">Strength &amp; Momentum</p>
        </div>
        <BullIcon className="h-6 w-6 text-gold-400" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="surface-card absolute -top-5 -right-3 hidden items-center gap-3 rounded-xl px-4 py-3 sm:right-0 sm:flex lg:-right-8"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-400/15 text-gold-300">
          <ShieldCheck className="h-4 w-4" />
        </div>
        <div>
          <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Bear Perspective</p>
          <p className="font-display text-xs font-bold text-white">Caution &amp; Risk</p>
        </div>
        <BearIcon className="h-6 w-6 text-mint-400" />
      </motion.div>

      {/* Compact bull/bear badges on mobile */}
      <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
        <span className="inline-flex items-center gap-2 rounded-lg border border-gold-400/25 bg-navy-900/80 px-3 py-2 text-[11px] font-semibold text-gold-300">
          <BullIcon className="h-4 w-4" /> Bullish Concepts
        </span>
        <span className="inline-flex items-center gap-2 rounded-lg border border-mint-400/25 bg-navy-900/80 px-3 py-2 text-[11px] font-semibold text-mint-400">
          <BearIcon className="h-4 w-4" /> Bearish Concepts
        </span>
      </div>
    </div>
  );
}
