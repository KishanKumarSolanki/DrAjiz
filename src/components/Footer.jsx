import { ArrowIcon } from './Icons';

export default function Footer({ onOpenBooking }) {
  return (
    <footer className="border-t border-brand-teal/10 bg-gradient-to-b from-brand-mint/70 to-white py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-3 sm:justify-start">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal font-display text-sm font-extrabold text-white shadow-tealGlow">
                DA
              </div>
              <div>
                <p className="font-display text-base font-bold text-brand-ink">Dr. Aijaz</p>
                <p className="mt-0.5 text-xs font-semibold tracking-wide text-brand-teal">
                  PhD in Clinical Sexology
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-brand-body">
              Private, confidential 1:1 consultations. Your personal details stay completely private.
            </p>
          </div>
          <div className="w-full sm:w-auto sm:min-w-[240px]">
            <p className="mb-2 text-center text-xs font-medium text-brand-body sm:text-left">
              Take the first step, privately.
            </p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-display text-sm font-bold shadow-tealGlow sm:w-auto"
            >
              <span>Take Back Control of My Sex Life</span>
              <ArrowIcon className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
        <div className="mt-7 border-t border-slate-200/80 pt-5">
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white/80 p-3.5">
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v4m0 4h.01M10.3 3.9 1.8 18.5A1.7 1.7 0 0 0 3.3 21h17.4a1.7 1.7 0 0 0 1.5-2.5L13.7 3.9a2 2 0 0 0-3.4 0Z"
              />
            </svg>
            <p className="text-xs leading-5 text-slate-600">
              This online consultation does not replace an in-person medical examination. Seek
              urgent care for chest pain, fainting, or sudden severe symptoms.
            </p>
          </div>
          <p className="mt-4 text-center text-[11px] leading-5 text-slate-500 sm:text-left">
            &copy; {new Date().getFullYear()} Dr. Aijaz. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
