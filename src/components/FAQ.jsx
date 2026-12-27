import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

export default function FAQ() {
  const { content } = useContent();
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => setOpenIndex((current) => (current === index ? null : index));

  return (
    <section
      id="faq"
      className="relative overflow-hidden border-y border-white/[0.07] bg-navy-900/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-gold-500/[0.045] blur-[110px]" />
      <div className="section-container relative">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Clear answers,"
          highlight="no confusion."
          description="Everything you need to know about GROW UP, our learning approach and the community."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {content.faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={`${item.question}-${index}`} delay={index * 0.04}>
                <div
                  className={`surface-card overflow-hidden rounded-xl transition-colors ${
                    isOpen ? 'border-gold-400/35' : ''
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-trigger-${index}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isOpen ? 'text-gold-400' : 'text-slate-500'
                          }`}
                        />
                        <span className="font-display text-sm font-bold text-white sm:text-base">
                          {item.question}
                        </span>
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all ${
                          isOpen
                            ? 'rotate-180 border-gold-400/40 bg-gold-400/15 text-gold-300'
                            : 'border-white/10 bg-white/[0.03] text-slate-400'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-white/[0.07] px-5 pt-4 pb-5 text-sm leading-relaxed text-slate-300 sm:px-6 sm:pl-[3.4rem]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
