import { AlertTriangle } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import Reveal from './ui/Reveal.jsx';

export default function RiskDisclaimer() {
  const { content } = useContent();

  return (
    <section aria-label="Important risk disclaimer" className="pb-16 sm:pb-20">
      <div className="section-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-gold-400/25 bg-gradient-to-r from-gold-500/[0.08] via-navy-900/80 to-navy-900/60 p-6 sm:p-7">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-gold-400 to-gold-600" />
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-400/30 bg-gold-400/12 text-gold-300">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold tracking-[0.2em] text-gold-400 uppercase">
                  Important Risk Disclaimer
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  {content.riskDisclaimer}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
