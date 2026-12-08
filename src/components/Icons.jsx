export function ArrowIcon({ className = 'w-5 h-5 shrink-0' }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}

export function CheckIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

const EYEBROW_TONES = {
  teal: 'bg-brand-mint/90 border-brand-teal/25 text-brand-teal',
  gold: 'bg-brand-goldLight border-brand-gold/30 text-brand-gold',
  rose: 'bg-rose-50 border-rose-200 text-rose-600',
};

export function SectionEyebrow({ children, tone = 'teal', className = '' }) {
  const toneClasses = EYEBROW_TONES[tone] || EYEBROW_TONES.teal;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-[0.18em] shadow-xs ${toneClasses} ${className}`}
    >
      {children}
    </span>
  );
}
