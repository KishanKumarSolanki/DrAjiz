import { ArrowIcon } from './Icons';

export default function Footer({ onOpenBooking }) {
  return (
    <footer className="relative overflow-hidden border-t border-brand-teal/10 bg-gradient-to-b from-brand-mint/50 via-white to-white py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 max-w-3xl rounded-full bg-brand-teal/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-10 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-12 sm:text-left">
          <div className="max-w-md">
            <div className="flex items-center justify-center gap-3.5 sm:justify-start">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-teal to-brand-teal/80 font-display text-sm font-extrabold tracking-wide text-white shadow-tealGlow ring-1 ring-inset ring-white/25">
                DA
              </div>
              <div className="text-left">
                <p className="font-display text-lg font-bold leading-tight text-brand-ink">
                  Dr. Aijaz
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-teal">
                  PhD in Clinical Sexology
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-brand-body">
              Private, confidential one-to-one consultations. Your personal details stay completely
              private.
            </p>
          </div>

          <div className="w-full max-w-sm rounded-3xl border border-brand-teal/15 bg-white/70 p-6 shadow-[0_20px_60px_-20px_rgba(15,118,110,0.25)] backdrop-blur sm:w-auto sm:min-w-[300px]">
            <p className="font-display text-base font-bold text-brand-ink">
              Take the first step, privately.
            </p>
            <p className="mt-1 text-xs text-brand-body">Confidential. Judgment-free. At your pace.</p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn btn-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-display text-sm font-bold shadow-tealGlow transition duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
            >
              <span>Take Back Control of My Sex Life</span>
              <ArrowIcon className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}