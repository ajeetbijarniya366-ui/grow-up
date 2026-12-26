import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { LEARNING_MODULES, LIVE_SESSIONS } from '../data/content.js';
import { SITE } from '../config/site.js';
import Button from './ui/Button.jsx';
import Icon from './ui/Icon.jsx';
import Modal from './ui/Modal.jsx';
import { Stagger, StaggerItem } from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

export default function LearningModules() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="learning"
      className="relative overflow-hidden border-y border-white/[0.07] bg-navy-900/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-35" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-gold-500/[0.05] blur-[120px]" />

      <div className="section-container relative">
        <SectionHeading
          eyebrow="Learning Modules"
          title="A clear roadmap from"
          highlight="basics to mastery."
          description="Explore focused modules designed to build your understanding step by step. Click Learn More to preview each syllabus."
        />

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
          {LEARNING_MODULES.map((module) => (
            <StaggerItem key={module.id} className="h-full">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="surface-card surface-card-hover group flex h-full flex-col rounded-2xl p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/10 text-gold-300 transition group-hover:border-gold-400/50 group-hover:bg-gold-400/15">
                    <Icon name={module.icon} className="h-6 w-6" />
                  </div>
                  <span className="font-display text-2xl font-extrabold text-white/[0.09]">
                    {module.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {module.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-slate-300/85">
                  {module.description}
                </p>

                <div className="mt-5 flex items-center gap-1.5 text-[11px] font-semibold text-mint-400">
                  <Clock className="h-3.5 w-3.5" />
                  {module.duration}
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(module)}
                  className="mt-5 inline-flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-bold text-gold-300 transition hover:border-gold-400/45 hover:bg-gold-400/10"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        eyebrow={`Module ${selected?.number ?? ''} · ${selected?.duration ?? ''}`}
        title={selected?.title ?? ''}
      >
        {selected && (
          <>
            <p className="text-slate-300">{selected.description}</p>
            <p className="mt-6 text-[11px] font-bold tracking-[0.18em] text-gold-400 uppercase">
              What you will cover
            </p>
            <ul className="mt-3 space-y-3">
              {selected.syllabus.map((topic) => (
                <li key={topic} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-400" />
                  {topic}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
              <Button href={SITE.telegramUrl} external variant="gold" size="md" className="flex-1">
                Access via Telegram Community
              </Button>
              <Button
                onClick={() => {
                  setSelected(null);
                  document.querySelector('#sessions')?.scrollIntoView({ behavior: 'smooth' });
                }}
                variant="subtle"
                size="md"
              >
                See Live Sessions
              </Button>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
              Educational content only. Not investment advice.
            </p>
          </>
        )}
      </Modal>
    </section>
  );
}
