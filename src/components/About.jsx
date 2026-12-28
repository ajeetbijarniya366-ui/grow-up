import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { Compass, Eye, ShieldCheck, Sparkles } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import Button from './ui/Button.jsx';
import Reveal from './ui/Reveal.jsx';

const PILLARS = [
  {
    icon: Compass,
    title: 'Structured Learning',
    text: 'Concepts arranged from fundamentals to advanced chart reading, so you always know what to study next.',
  },
  {
    icon: Eye,
    title: 'Clarity Over Noise',
    text: 'Market updates explained in plain language with a focus on why moves happen, not hype.',
  },
  {
    icon: ShieldCheck,
    title: 'Risk-First Mindset',
    text: 'Capital protection, discipline and research placed at the centre of every lesson.',
  },
];

function AnimatedNumber({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, to, {
      duration: 1.3,
      ease: 'easeOut',
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export default function About() {
  const { content } = useContent();

  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute top-10 right-0 h-96 w-96 animate-drift rounded-full bg-gold-500/[0.05] blur-[120px]" />
      <div className="section-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left visual panel */}
        <Reveal className="order-2 lg:order-1">
          <div className="surface-card relative overflow-hidden rounded-3xl p-5 sm:p-7">
            <div className="pointer-events-none absolute inset-0 grid-lines opacity-35" />
            <div className="gold-glow pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full blur-2xl" />

            <div className="relative">
              {/* Market learning photo */}
              <div className="relative overflow-hidden rounded-2xl border border-gold-400/20">
                <img
                  src="/images/market-learning.jpg"
                  alt="A stock market learning workspace with a chart on a laptop and study notes"
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="800"
                  className="h-44 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-52"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg border border-gold-400/30 bg-navy-950/80 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-gold-300 uppercase backdrop-blur-md">
                  <Sparkles className="h-3 w-3" /> Learn · Analyse · Grow
                </span>
              </div>

              <div className="mb-5 mt-6 inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-400/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-gold-300 uppercase">
                Our Philosophy
              </div>
              <p className="font-display text-xl leading-snug font-bold text-white sm:text-2xl">
                “Understanding the market is the first step toward{' '}
                <span className="text-gradient-gold">confident decisions.</span>”
              </p>

              <div className="mt-6 space-y-3.5">
                {PILLARS.map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="flex items-start gap-4 rounded-xl border border-white/[0.08] bg-navy-950/55 p-4 transition-colors hover:border-gold-400/25"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-400/12 text-gold-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-white">{title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right copy */}
        <Reveal delay={0.1} className="order-1 lg:order-2">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.2em] text-gold-300 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            About GROW UP
          </div>
          <h2 className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-[1.15] text-white">
            Grow Your <span className="text-gradient-gold">Market Knowledge</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-slate-300 sm:text-base">
            GROW UP is an educational platform focused on helping people understand stock market
            concepts, market analysis and trading fundamentals. We break down complex ideas into
            clear, practical lessons — from reading your first candlestick to understanding index
            structure and protecting your capital.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
            Our goal is not to predict the market or promise outcomes. It is to help you build a
            thoughtful, disciplined foundation so you can approach market decisions with research and
            confidence.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3 border-y border-white/10 py-6">
            <div>
              <p className="font-display text-2xl font-extrabold text-gold-300 sm:text-3xl">
                <AnimatedNumber to={content.modules?.length || 6} />
              </p>
              <p className="mt-1 text-[11px] font-semibold text-slate-400">Core Modules</p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-mint-400 sm:text-3xl">Live</p>
              <p className="mt-1 text-[11px] font-semibold text-slate-400">Learning Sessions</p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                <AnimatedNumber to={100} suffix="%" />
              </p>
              <p className="mt-1 text-[11px] font-semibold text-slate-400">Educational</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#learning" variant="gold" size="md">
              View Learning Modules
            </Button>
            <Button href="#sessions" variant="subtle" size="md">
              See Live Sessions
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
