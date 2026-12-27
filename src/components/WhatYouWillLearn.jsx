import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import { Stagger, StaggerItem } from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

export default function WhatYouWillLearn() {
  const { content } = useContent();

  return (
    <section
      id="outcomes"
      className="relative overflow-hidden border-y border-white/[0.07] bg-navy-900/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-35" />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-mint-500/[0.06] blur-[100px]" />
      <div className="section-container relative">
        <SectionHeading
          eyebrow="Learning Outcomes"
          title="What you will"
          highlight="actually learn."
          description="Practical, concept-first knowledge designed to help you read the market with clarity and discipline."
        />

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
          {content.outcomes.map((item, index) => (
            <StaggerItem key={`${item}-${index}`} className="h-full">
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
                className="surface-card surface-card-hover flex h-full items-start gap-3.5 rounded-xl p-5"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-mint-400/15 text-mint-400 ring-1 ring-mint-400/25">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="text-[14px] font-semibold leading-snug text-slate-100">
                  {item}
                </span>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
