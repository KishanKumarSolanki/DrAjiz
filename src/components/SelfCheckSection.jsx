import { useState } from 'react';
import { ArrowIcon, CheckIcon, SectionEyebrow } from './Icons';

const SELF_CHECK_ITEMS = [
  'Frustrated with sexual problems such as PE and ED?',
  'Challenged to enjoy sex as much as you want to?',
  'Afraid your sexual problems may damage your relationship?',
  'Guilty and ashamed because you feel unable to satisfy your wife?',
  "Avoiding intimacy because you're scared of experiencing the same problem again?",
];

export default function SelfCheckSection({ onOpenBooking }) {
  const [checkedIndices, setCheckedIndices] = useState([]);

  const toggleCheck = (index) => {
    setCheckedIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const totalChecks = SELF_CHECK_ITEMS.length;
  const checkedCount = checkedIndices.length;
  const checkProgressPct = Math.round((checkedCount / totalChecks) * 100);

  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 reveal">
          <SectionEyebrow tone="gold">Private Self-Check</SectionEyebrow>
          <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-4">
            Are you feeling…
          </h2>
          <p className="text-sm sm:text-base text-brand-body mt-2">
            Tap what applies to you. Nothing is saved or shared.
          </p>
        </div>

        <div className="space-y-3 reveal">
          {SELF_CHECK_ITEMS.map((question, idx) => {
            const isChecked = checkedIndices.includes(idx);
            return (
              <button
                key={question}
                type="button"
                onClick={() => toggleCheck(idx)}
                aria-pressed={isChecked}
                className={`check-card w-full text-left bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-card ${
                  isChecked ? 'checked' : ''
                }`}
              >
                <span className="check-box w-6 h-6 rounded-lg border-2 border-slate-300 flex items-center justify-center shrink-0">
                  <CheckIcon className="w-4 h-4" />
                </span>
                <span className="check-text font-medium text-brand-ink text-[15px] sm:text-lg">
                  {question}
                </span>
                <svg
                  className="check-arrow w-5 h-5 hidden sm:block"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            );
          })}
        </div>

        {/* Result card with progress + CTA */}
        <div className="reveal mt-7 relative overflow-hidden rounded-3xl border border-brand-teal/20 bg-gradient-to-br from-brand-mint via-white to-brand-goldLight/60 p-5 sm:p-7 shadow-card">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-brand-teal/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-amber-200/40 blur-3xl pointer-events-none" />

          <div className="relative">
            <div className="flex items-center justify-between text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-teal mb-2">
              <span>Your self-check</span>
              <span>
                {checkedCount} of {totalChecks} selected
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/80 border border-brand-teal/10 overflow-hidden mb-4">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-teal to-brand-gold transition-all duration-500 ease-out"
                style={{ width: `${checkProgressPct}%` }}
              />
            </div>

            <p className="font-display font-bold text-brand-ink text-base sm:text-xl text-center leading-snug">
              {checkedCount > 0
                ? `You selected ${checkedCount} of ${totalChecks}. If you say “Yes” to any of these, then keep reading…`
                : 'If you say “Yes” to any of these, then keep reading…'}
            </p>
            <p className="text-center text-xs sm:text-sm text-brand-body mt-1.5">
              A private 30-minute consultation can help you find out what&apos;s actually going
              wrong.
            </p>

            <div className="mt-5 sm:mt-6 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="btn btn-primary w-full sm:w-auto sm:min-w-[340px] font-display font-bold text-base sm:text-lg px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-3"
              >
                <span>Yes, I Want to Improve My Sexual Performance</span>
                <ArrowIcon />
              </button>
              <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-500 font-medium">
                <svg
                  className="w-3.5 h-3.5 text-brand-teal"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                Confidential &middot; No spam &middot; Reply on WhatsApp
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
