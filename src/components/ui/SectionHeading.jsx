import Reveal from './Reveal.jsx';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  highlight,
}) {
  const isCenter = align === 'center';

  return (
    <Reveal className={`${isCenter ? 'mx-auto text-center' : 'text-left'} max-w-3xl`}>
      {eyebrow && (
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.2em] text-gold-300 uppercase`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-[1.15] text-white">
        {title}
        {highlight && <span className="text-gradient-gold"> {highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] leading-relaxed text-slate-300/85 sm:text-base">
          {description}
        </p>
      )}
    </Reveal>
  );
}
