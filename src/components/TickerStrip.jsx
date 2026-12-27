import { useContent } from '../context/ContentContext.jsx';

export default function TickerStrip() {
  const { content } = useContent();
  const items = [...(content.ticker || []), ...(content.ticker || [])];

  return (
    <div className="relative overflow-hidden border-y border-white/[0.08] bg-navy-900/70 py-3.5" aria-label="Educational learning topics">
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
  );
}
