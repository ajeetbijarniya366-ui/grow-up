import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import Logo from './Logo.jsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function MemberGate({ onAuthenticated, initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode); // login | signup
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isSignup = mode === 'signup';

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setFieldErrors({});
  };

  const update = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setError('');
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const errors = {};
    if (isSignup && values.name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).';
    if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter a valid email address.';
    if (values.password.length < 6) errors.password = 'Password must be at least 6 characters.';
    if (isSignup && values.password !== values.confirm) errors.confirm = 'Passwords do not match.';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setError('');

    try {
      const endpoint = isSignup ? '/api/auth/register' : '/api/auth/login';
      const payload = isSignup
        ? { name: values.name.trim(), email: values.email.trim(), password: values.password }
        : { email: values.email.trim(), password: values.password };
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }
      onAuthenticated(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = `w-full rounded-xl border bg-navy-950/75 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition focus:outline-none`;

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-950 px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-gold-500/[0.09] blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[420px] w-[420px] rounded-full bg-mint-500/[0.08] blur-[110px]" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-navy-900/70 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl lg:grid-cols-[1fr_1fr]">
        {/* Brand side */}
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-white/10 bg-gradient-to-br from-navy-850 via-navy-900 to-navy-950 p-10 lg:flex">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
          <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-gold-500/10 blur-[80px]" />

          <div className="relative">
            <Logo />
          </div>

          <div className="relative my-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1.5 text-[10px] font-extrabold tracking-[0.18em] text-gold-300 uppercase">
              <Sparkles className="h-3 w-3" />
              Members Only
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] text-white">
              LEARN THE MARKET. <span className="text-gradient-gold">GROW WITH CONFIDENCE.</span>
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Sign in to access structured stock market education, daily insights, live learning
              sessions and our community.
            </p>
            <div className="mt-8 space-y-3">
              {[
                { icon: GraduationCap, text: 'Beginner-friendly structured modules' },
                { icon: TrendingUp, text: 'NIFTY & BANK NIFTY learning insights' },
                { icon: ShieldCheck, text: 'Education first · risk awareness always' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-xs font-semibold text-slate-300">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-mint-400/12 text-mint-400">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {text}
                </div>
              ))}
            </div>
          </div>

          <p className="relative text-[11px] leading-relaxed text-slate-500">
            Educational information only. Not investment advice.
          </p>
        </div>

        {/* Form side */}
        <div className="relative p-7 sm:p-10 lg:p-12">
          <div className="mb-7 lg:hidden">
            <Logo />
          </div>

          <div className="inline-flex w-full rounded-xl border border-white/10 bg-navy-950/60 p-1">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`flex-1 rounded-lg py-2.5 text-xs font-extrabold tracking-wide transition ${
                !isSignup ? 'bg-gold-400 text-navy-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`flex-1 rounded-lg py-2.5 text-xs font-extrabold tracking-wide transition ${
                isSignup ? 'bg-gold-400 text-navy-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <h2 className="mt-7 font-display text-2xl font-extrabold text-white sm:text-3xl">
              {isSignup ? 'Create your account' : 'Welcome back'}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              {isSignup
                ? 'Sign up once to enter the GROW UP learning space.'
                : 'Log in to continue exploring GROW UP.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
              {isSignup && (
                <div>
                  <label htmlFor="member-name" className="mb-1.5 block text-[11px] font-bold tracking-wide text-slate-300 uppercase">
                    Full Name
                  </label>
                  <input
                    id="member-name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => update('name', event.target.value)}
                    placeholder="Your name"
                    className={`${inputClass} ${fieldErrors.name ? 'border-rose-400/70' : 'border-white/12 focus:border-gold-400/70'}`}
                  />
                  {fieldErrors.name && <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.name}</p>}
                </div>
              )}

              <div>
                <label htmlFor="member-email" className="mb-1.5 block text-[11px] font-bold tracking-wide text-slate-300 uppercase">
                  Email Address
                </label>
                <input
                  id="member-email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(event) => update('email', event.target.value)}
                  placeholder="you@example.com"
                  className={`${inputClass} ${fieldErrors.email ? 'border-rose-400/70' : 'border-white/12 focus:border-gold-400/70'}`}
                />
                {fieldErrors.email && <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.email}</p>}
              </div>

              <div>
                <label htmlFor="member-password" className="mb-1.5 block text-[11px] font-bold tracking-wide text-slate-300 uppercase">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="member-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                    value={values.password}
                    onChange={(event) => update('password', event.target.value)}
                    placeholder="At least 6 characters"
                    className={`${inputClass} pr-11 ${fieldErrors.password ? 'border-rose-400/70' : 'border-white/12 focus:border-gold-400/70'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((show) => !show)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 transition hover:text-gold-300"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {fieldErrors.password && <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.password}</p>}
              </div>

              {isSignup && (
                <div>
                  <label htmlFor="member-confirm" className="mb-1.5 block text-[11px] font-bold tracking-wide text-slate-300 uppercase">
                    Confirm Password
                  </label>
                  <input
                    id="member-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={values.confirm}
                    onChange={(event) => update('confirm', event.target.value)}
                    placeholder="Repeat your password"
                    className={`${inputClass} ${fieldErrors.confirm ? 'border-rose-400/70' : 'border-white/12 focus:border-gold-400/70'}`}
                  />
                  {fieldErrors.confirm && <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.confirm}</p>}
                </div>
              )}

              {error && (
                <p className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-xs font-semibold text-rose-200">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-sheen mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-600 via-gold-400 to-gold-300 py-3.5 text-sm font-extrabold text-navy-950 transition hover:-translate-y-0.5 disabled:opacity-60"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                {submitting
                  ? 'Please wait...'
                  : isSignup
                    ? 'Create Account & Enter'
                    : 'Log In to GROW UP'}
                {!submitting && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-500">
              {isSignup ? 'Already have an account?' : 'New to GROW UP?'}{' '}
              <button
                type="button"
                onClick={() => switchMode(isSignup ? 'login' : 'signup')}
                className="font-bold text-gold-300 hover:text-gold-200"
              >
                {isSignup ? 'Log in' : 'Create an account'}
              </button>
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <CheckCircle2 className="h-3.5 w-3.5 text-mint-400" />
                Secure login
              </span>
              <a href="/admin" className="font-semibold text-slate-500 transition hover:text-gold-300">
                Admin Panel →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
