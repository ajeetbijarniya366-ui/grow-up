import { motion } from 'framer-motion';
import { CalendarDays, Clock3, Radio, Send, Video } from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import useSessionCountdown from '../hooks/useSessionCountdown.js';
import Button from './ui/Button.jsx';
import Reveal, { Stagger, StaggerItem } from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

function SessionCard({ session, telegramUrl }) {
  const countdown = useSessionCountdown(session.day, session.time);

  return (
    <StaggerItem className="h-full">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="surface-card surface-card-hover relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-7"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gold-400/[0.06] blur-2xl" />

        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-mint-400/30 bg-mint-400/10 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-mint-400 uppercase">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-mint-400" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint-400" />
            </span>
            {session.badge}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
            <Video className="h-3.5 w-3.5 text-gold-400" />
            Live
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-white">
          {session.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
          {session.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {(session.topics || []).map((topic) => (
            <span
              key={topic}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-slate-300"
            >
              {topic}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 text-xs font-semibold text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-gold-400" />
            {session.day}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-4 w-4 text-gold-400" />
            {session.time}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          {countdown ? (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-gold-400/25 bg-gold-400/10 px-2.5 py-1 text-[11px] font-bold text-gold-300">
              <Radio className="h-3 w-3 animate-pulse" />
              Next in {countdown}
            </span>
          ) : (
            <span className="text-[11px] font-semibold text-slate-500">
              Schedule shared in community
            </span>
          )}
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-bold text-gold-300 transition hover:text-gold-200"
          >
            Get reminder →
          </a>
        </div>
      </motion.article>
    </StaggerItem>
  );
}

export default function LiveSessions() {
  const { content } = useContent();

  return (
    <section id="sessions" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-mint-500/[0.06] blur-[120px]" />
      <div className="section-container relative">
        <SectionHeading
          eyebrow="Live Learning Sessions"
          title="Learn together,"
          highlight="in real time."
          description="Interactive educational sessions with structured topics and open Q&A. Exact schedules and links are shared inside our Telegram community."
        />

        <Stagger className="mt-12 grid gap-6 lg:grid-cols-3" stagger={0.11}>
          {content.sessions.map((session) => (
            <SessionCard key={session.id} session={session} telegramUrl={content.telegramUrl} />
          ))}
        </Stagger>

        <Reveal delay={0.15} className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="inline-flex items-center gap-2 text-xs text-slate-400">
            <Radio className="h-4 w-4 text-mint-400" />
            Session timings and topics are announced in the community.
          </p>
          <Button href={content.telegramUrl} external variant="gold" size="lg" icon={Send} showIcon>
            Join Our Community
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
