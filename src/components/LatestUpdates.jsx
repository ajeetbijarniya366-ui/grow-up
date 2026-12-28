import { motion } from 'framer-motion';
import { ArrowUpRight, Clock3, Newspaper, Radio } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import useLiveStats from '../hooks/useLiveStats.js';
import { Stagger, StaggerItem } from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

function relativeTime(iso) {
  if (!iso) return 'Just now';
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function LatestUpdates() {
  const { content } = useContent();
  const stats = useLiveStats();
  const updates = Array.isArray(content.updates) ? content.updates.slice(0, 6) : [];

  return (
    <section id="updates" className="relative py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -right-32 top-1/4 h-80 w-80 rounded-full bg-mint-500/[0.06] blur-[110px]" />
      <div className="section-container relative">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Live Learning Feed"
            title="Fresh notes from"
            highlight="the community."
            description="Educational notes, session recaps and market concepts — updated right from the admin panel."
          />
          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-mint-400/30 bg-mint-400/10 px-3.5 py-2 text-[11px] font-bold text-mint-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-mint-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-400" />
            </span>
            <Radio className="h-3.5 w-3.5" />
            Live · Synced {relativeTime(stats.lastUpdated)}
          </div>
        </div>

        {updates.length === 0 ? (
          <div className="surface-card mt-12 rounded-2xl p-8 text-center text-sm text-slate-400">
            No updates yet. Add one from the <strong className="text-gold-300">Admin Panel → Latest Updates</strong>.
          </div>
        ) : (
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
            {updates.map((update) => (
              <StaggerItem key={update.id || update.title} className="h-full">
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="surface-card surface-card-hover group flex h-full flex-col rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-gold-400/30 bg-gold-400/10 px-2.5 py-1 text-[10px] font-extrabold tracking-[0.14em] text-gold-300 uppercase">
                      <Newspaper className="h-3 w-3" />
                      {update.tag || 'UPDATE'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                      <Clock3 className="h-3 w-3 text-mint-400" />
                      {update.date || 'Recent'}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">
                    {update.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-slate-300/85">
                    {update.description}
                  </p>
                  <a
                    href={content.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-gold-300 transition hover:text-gold-200"
                  >
                    Discuss in community
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </motion.article>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}
