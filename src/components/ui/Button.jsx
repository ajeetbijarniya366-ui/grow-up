import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const VARIANTS = {
  gold:
    'bg-gradient-to-r from-gold-600 via-gold-400 to-gold-300 text-navy-950 shadow-[0_12px_32px_-10px_rgba(245,185,33,0.65)] hover:shadow-[0_18px_44px_-8px_rgba(245,185,33,0.9)] ring-1 ring-inset ring-white/30 btn-sheen gold-pulse',
  outline:
    'border border-gold-400/45 bg-white/[0.03] text-white hover:border-gold-400 hover:bg-gold-400/10 hover:shadow-[0_12px_30px_-14px_rgba(245,185,33,0.55)] btn-sheen',
  navy: 'bg-navy-950 text-gold-300 shadow-lg hover:bg-navy-900 btn-sheen',
  subtle:
    'border border-white/15 bg-white/[0.04] text-slate-100 hover:border-gold-400/50 hover:text-gold-300 hover:bg-gold-400/[0.06] btn-sheen',
};

const SIZES = {
  sm: 'px-4 py-2.5 text-xs',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-sm',
  xl: 'px-7 py-4 text-sm',
};

export default function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'gold',
  size = 'md',
  icon: Icon = ArrowUpRight,
  showIcon = false,
  external = false,
  className = '',
  disabled = false,
}) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-xl font-bold tracking-wide transition-all duration-300 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  const content = (
    <>
      <span className="transition-transform duration-300 group-hover:tracking-[0.03em]">
        {children}
      </span>
      {showIcon && (
        <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      )}
    </>
  );

  const motionProps = {
    whileHover: { y: -3, scale: 1.015 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 420, damping: 24 },
  };

  if (href) {
    const isExternal = external || /^https?:\/\//.test(href);
    return (
      <motion.a
        {...motionProps}
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {content}
    </motion.button>
  );
}
