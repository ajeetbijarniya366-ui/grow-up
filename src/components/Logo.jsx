export default function Logo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-400/35 bg-gradient-to-br from-navy-800 to-navy-950 shadow-[0_8px_24px_-8px_rgba(245,185,33,0.5)]">
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="grow-up-gold" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#E5A316" />
              <stop offset="1" stopColor="#FFE293" />
            </linearGradient>
          </defs>
          <rect x="7" y="23" width="5" height="10" rx="1.4" fill="url(#grow-up-gold)" opacity=".6" />
          <rect x="16" y="17" width="5" height="16" rx="1.4" fill="url(#grow-up-gold)" opacity=".85" />
          <rect x="25" y="11" width="5" height="22" rx="1.4" fill="url(#grow-up-gold)" />
          <path
            d="M7 19 L16 13 L25 7 M25 7 H19 M25 7 V13"
            stroke="#34D399"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-extrabold tracking-[0.06em] text-white sm:text-xl">
            GROW <span className="text-gradient-gold">UP</span>
          </span>
          <span className="mt-1 text-[9px] font-semibold tracking-[0.24em] text-slate-400 uppercase">
            Market Education
          </span>
        </span>
      )}
    </span>
  );
}
