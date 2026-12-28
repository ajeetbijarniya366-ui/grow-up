import { useEffect, useState } from 'react';
import { Activity, Clock3 } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';

const PULSES = [
  'Educational market notes · NIFTY & BANK NIFTY structure',
  'Risk-first learning · Plan before you act',
  'Live learning sessions · Announced in the community',
  'Price action & chart reading · Concept over noise',
];

function formatIstTime(date) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

export default function TickerStrip() {
  const { content } = useContent();
  const [now, setNow] = useState(() => new Date());
  const [pulseIndex, setPulseIndex] = useState(0);
  const items = [...(content.ticker || []), ...(content.ticker || [])];

  useEffect(() => {
    const clock = window.setInterval(() => setNow(new Date()), 1000);
    const pulse = window.setInterval(() => setPulseIndex((i) => (i + 1) % PULSES.length), 6000);
    return () => {
      window.clearInterval(clock);
      window.clearInterval(pulse);
    };
  }, []);

  return (
    <div className="relative overflow-hidden border-y border-white/[0.08] bg-navy-900/70">
      {/* Live pulse bar */}
      <div className="relative flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-b border-white/[0.06] px-4 py-2 text-[10px] font-semibold sm:justify-between sm:px-6">
        <span className="inline-flex items-center gap-1.5 text-gold-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-mint-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-400" />
          </span>
          <Activity className="h-3 w-3" />
          <span className="uppercase tracking-[0.16em]">GROW UP Live Pulse</span>
        </span>
        <span key={pulseIndex} className="text-slate-300 transition-opacity duration-500">
          {PULSES[pulseIndex]}
        </span>
        <span className="inline-flex items-center gap-1.5 text-slate-400">
          <Clock3 className="h-3 w-3 text-gold-400" />
          IST {formatIstTime(now)}
          <span className="hidden text-slate-600 md:inline">· Educational only</span>
        </span>
      </div>

      {/* Scrolling topics */}
      <div className="relative overflow-hidden py-3.5" aria-label="Educational learning topics">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-navy-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-navy-950 to-transparent" />
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {items.map((item, index) => (
            <div key={`${item.symbol}-${index}`} className="flex items-center gap-3 text-xs">
              <span className="font-display font-bold tracking-[0.12em] text-white uppercase">
                {item.symbol}
              </span>
              <span
                className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                  item.tone === 'green'
                    ? 'border-mint-400/30 bg-mint-400/10 text-mint-400'
                    : 'border-gold-400/30 bg-gold-400/10 text-gold-300'
                }`}
              >
                {item.value}
              </span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-400">{item.change}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
