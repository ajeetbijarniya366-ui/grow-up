import { motion } from 'framer-motion';
import { ArrowRight, Send } from 'lucide-react';
import { HOW_IT_WORKS } from '../data/content.js';
import { useContent } from '../context/ContentContext.jsx';
import Button from './ui/Button.jsx';
import Reveal, { Stagger, StaggerItem } from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

export default function HowItWorks() {
  const { content } = useContent();

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-y border-white/[0.07] bg-navy-900/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
      <div className="section-container relative">
        <SectionHeading
          eyebrow="How It Works"
          title="Three simple steps to"
          highlight="start learning."
          description="No complicated onboarding. Just join, explore and build your market knowledge at your own pace."
        />

        <Stagger className="relative mt-14 grid gap-8 md:grid-cols-3 md:gap-6" stagger={0.13}>
          {/* Connector line */}
          <div className="pointer-events-none absolute top-8 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-gold-400/45 to-transparent md:block" />

          {HOW_IT_WORKS.map((item, index) => (
            <StaggerItem key={item.step} className="h-full">
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.28 }}
                className="surface-card surface-card-hover relative flex h-full flex-col items-center rounded-2xl p-7 text-center"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold-400/40 bg-gradient-to-br from-gold-500/25 to-navy-900 font-display text-xl font-extrabold text-gold-300 shadow-[0_0_30px_-8px_rgba(245,185,33,0.5)]">
                  {item.step}
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                  {item.description}
                </p>
                {index < HOW_IT_WORKS.length - 1 && (
                  <ArrowRight className="mt-6 hidden h-5 w-5 text-gold-400/60 md:block lg:hidden" />
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.2} className="mt-10 text-center">
          <Button href={content.telegramUrl} external variant="outline" size="md" icon={Send} showIcon>
            Join Telegram to Begin
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
