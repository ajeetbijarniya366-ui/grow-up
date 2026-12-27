const inputClass =
  'w-full rounded-xl border border-white/12 bg-navy-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-gold-400/70 focus:outline-none';

export function Field({ label, hint, required, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[11px] font-bold tracking-wide text-slate-300 uppercase">
        {label}
        {required && <span className="ml-1 text-gold-400">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-slate-500">{hint}</span>}
    </label>
  );
}

export function TextInput({ label, hint, required, className, ...props }) {
  return (
    <Field label={label} hint={hint} required={required} className={className}>
      <input className={inputClass} {...props} />
    </Field>
  );
}

export function TextArea({ label, hint, required, rows = 3, className, ...props }) {
  return (
    <Field label={label} hint={hint} required={required} className={className}>
      <textarea rows={rows} className={`${inputClass} resize-y`} {...props} />
    </Field>
  );
}

export function SelectInput({ label, hint, options = [], className, ...props }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <select className={inputClass} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-navy-900">
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function ToggleInput({ label, checked, onChange, hint }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <span>
        <span className="block text-sm font-semibold text-white">{label}</span>
        {hint && <span className="mt-0.5 block text-xs text-slate-500">{hint}</span>}
      </span>
      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(event) => onChange(event.target.checked)}
        className="h-5 w-5 shrink-0 accent-gold-400"
      />
    </label>
  );
}

export const ADMIN_INPUT_CLASS = inputClass;
