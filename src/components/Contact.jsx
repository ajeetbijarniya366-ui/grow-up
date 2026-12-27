import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock3,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useContent } from '../context/ContentContext.jsx';
import Button from './ui/Button.jsx';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL = { name: '', email: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a short message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export default function Contact() {
  const { content } = useContent();
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
  };

  const mailtoHref = `mailto:${content.email}?subject=${encodeURIComponent(
    `GROW UP enquiry from ${values.name.trim()}`
  )}&body=${encodeURIComponent(
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
  )}`;

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-mint-500/[0.05] blur-[120px]" />
      <div className="section-container relative">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have a question?"
          highlight="Let’s talk."
          description="Reach out about our learning modules, community or live sessions. We’re always happy to help new learners."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* Contact info */}
          <Reveal className="h-full">
            <div className="surface-card flex h-full flex-col rounded-2xl p-7 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">Connect with GROW UP</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Choose the channel that works best for you. For the fastest community updates,
                Telegram is our primary hub.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href={`mailto:${content.email}`}
                  className="group flex items-start gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition hover:border-gold-400/40 hover:bg-gold-400/[0.05]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-400/12 text-gold-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-[0.16em] text-slate-400 uppercase">
                      Email Address
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold text-white group-hover:text-gold-300">
                      {content.email}
                    </p>
                  </div>
                </a>

                <a
                  href={content.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition hover:border-mint-400/40 hover:bg-mint-400/[0.05]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mint-400/12 text-mint-400">
                    <Send className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] text-slate-400 uppercase">
                      Telegram Community
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white group-hover:text-mint-400">
                      Join our learning channel
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-400/12 text-sky-300">
                    <Clock3 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] text-slate-400 uppercase">
                      Community Activity
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Daily insights &amp; weekly live sessions
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-7">
                <div className="flex items-start gap-3 rounded-xl border border-gold-400/20 bg-gold-400/[0.06] p-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                  <p className="text-xs leading-relaxed text-slate-300">
                    GROW UP shares educational information only. We never ask for trading passwords,
                    brokerage credentials or account access.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.1} className="h-full">
            <div className="surface-card h-full rounded-2xl p-7 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center py-8 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-mint-400/15 text-mint-400 ring-1 ring-mint-400/30">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">
                    Message ready, {values.name.trim().split(' ')[0]}!
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
                    Your details are validated. Open your email app to send this message directly to
                    the GROW UP team.
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button href={mailtoHref} external variant="gold" size="md" icon={Send} showIcon>
                      Send via Email App
                    </Button>
                    <Button
                      onClick={() => {
                        setSubmitted(false);
                        setValues(INITIAL);
                        setErrors({});
                      }}
                      variant="subtle"
                      size="md"
                    >
                      Write Another
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-display text-xl font-bold text-white">Send us a message</h3>
                  <p className="mt-1.5 text-sm text-slate-400">
                    Fill in the details below and we’ll get back to you.
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-xs font-bold tracking-wide text-slate-200 uppercase">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-xl border bg-navy-950/70 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition focus:outline-none ${
                          errors.name
                            ? 'border-rose-400/70 focus:border-rose-400'
                            : 'border-white/12 focus:border-gold-400/70'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-xs font-bold tracking-wide text-slate-200 uppercase">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full rounded-xl border bg-navy-950/70 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition focus:outline-none ${
                          errors.email
                            ? 'border-rose-400/70 focus:border-rose-400'
                            : 'border-white/12 focus:border-gold-400/70'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="mb-2 block text-xs font-bold tracking-wide text-slate-200 uppercase">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={values.message}
                        onChange={handleChange}
                        placeholder="Tell us what you’d like to learn or ask about..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        className={`w-full resize-y rounded-xl border bg-navy-950/70 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition focus:outline-none ${
                          errors.message
                            ? 'border-rose-400/70 focus:border-rose-400'
                            : 'border-white/12 focus:border-gold-400/70'
                        }`}
                      />
                      {errors.message && (
                        <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <Button type="submit" variant="gold" size="lg" icon={Send} showIcon className="mt-6 w-full sm:w-auto">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
