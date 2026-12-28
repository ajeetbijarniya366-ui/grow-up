import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, CandlestickChart, LineChart, ShieldCheck } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import Button from './ui/Button.jsx';
import Reveal from './ui/Reveal.jsx';

const BADGES = [
  { icon: LineChart, label: 'NIFTY & BANK NIFTY', tone: 'gold' },
  { icon: CandlestickChart, label: 'Price Action', tone: 'mint' },
  { icon: ShieldCheck, label: 'Risk First', tone: 'gold' },
];

export default function MarketShowcase() {
  const { content } = useContent();
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : ['-6%', '6%']);

  return (
    <section aria-label="Stock market visual showcase" className="py-8 sm:py-10">
      <div className="section-container">
        <Reveal>
          <div
            ref={ref}
            className="photo-frame group relative overflow-hidden rounded-3xl sm:rounded-[2rem]"
          >
            <motion.img
              src="/images/market-hero.jpg"
              alt="Stock market trading charts and candlestick analysis on a financial monitor"
              loading="lazy"
              decoding="async"
              width="1600"
              height="900"
              style={{ y: imageY }}
              className="absolute inset-0 h-[118%] w-full object-cover object-center opacity-55 transition-transform duration-700 group-hover:scale-[1.03] sm:opacity-65"
            />

            {/* Brand-tinted overlays */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/30" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/35" />
            <div className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-gold-500/20 blur-[90px]" />

            <div className="relative flex min-h-[340px] flex-col justify-end p-6 sm:min-h-[380px] sm:p-10 lg:min-h-[430px] lg:p-14">
              <div className="max-w-xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-navy-950/70 px-3.5 py-1.5 text-[10px] font-extrabold tracking-[0.2em] text-gold-300 uppercase backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint-400" />
                  Inside the Market
                </div>

                <h2 className="font-display text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl lg:text-4xl">
                  Read the charts.{' '}
                  <span className="text-gradient-gold">Understand the story.</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-200/85 sm:text-base">
                  Every candle, trend and level has a lesson. Learn to interpret market structure
                  with a clear process — not guesswork.
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {BADGES.map(({ icon: Icon, label, tone }) => (
                    <span
                      key={label}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-[11px] font-bold backdrop-blur-md ${
                        tone === 'mint'
                          ? 'border-mint-400/35 bg-navy-950/70 text-mint-400'
                          : 'border-gold-400/35 bg-navy-950/70 text-gold-300'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href={content.telegramUrl} external variant="gold" size="md" icon={ArrowUpRight} showIcon>
                    Join Market Community
                  </Button>
                  <Button href="#learning" variant="subtle" size="md">
                    Explore Modules
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
