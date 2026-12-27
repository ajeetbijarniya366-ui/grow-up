import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import Icon from './ui/Icon.jsx';
import { Stagger, StaggerItem } from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const ACCENTS = {
  gold: {
    icon: 'bg-gold-400/12 text-gold-300 border-gold-400/25',
    bar: 'from-gold-400 to-gold-600',
    tag: 'text-gold-300',
  },
  green: {
    icon: 'bg-mint-400/12 text-mint-400 border-mint-400/25',
    bar: 'from-mint-400 to-emerald-600',
    tag: 'text-mint-400',
  },
  blue: {
    icon: 'bg-sky-400/12 text-sky-300 border-sky-400/25',
    bar: 'from-sky-400 to-blue-600',
    tag: 'text-sky-300',
  },
};

export default function MarketCategories() {
  const { content } = useContent();

  return (
    <section id="categories" className="relative py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/[0.035] blur-[120px]" />
      <div className="section-container relative">
        <SectionHeading
          eyebrow="What We Cover"
          title="Focused paths into the"
          highlight="stock market."
          description="Three core pillars that turn market noise into a clear, structured learning experience."
        />

        <Stagger className="mt-12 grid gap-6 md:grid-cols-3" stagger={0.12}>
          {content.categories.map((item) => {
            const accent = ACCENTS[item.accent] || ACCENTS.gold;
            return (
              <StaggerItem key={item.id} className="h-full">
                <motion.article
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.3 }}
                  className="surface-card surface-card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl p-7"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accent.bar} opacity-80`}
                  />
                  <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-white/[0.03] blur-2xl transition group-hover:bg-gold-400/[0.06]" />

                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${accent.icon}`}
                    >
                      <Icon name={item.icon} className="h-6 w-6" />
                    </div>
                    <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${accent.tag}`}>
                      {item.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex items-center gap-2.5 text-[13px] text-slate-300">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint-400/15 text-mint-400">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#learning"
                    className="mt-7 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-gold-300 transition hover:text-gold-200"
                  >
                    Explore this path
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </motion.article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
