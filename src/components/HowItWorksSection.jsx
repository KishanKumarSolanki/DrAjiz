import { ArrowIcon, SectionEyebrow } from './Icons';

const POSSIBLE_FACTORS = [
  {
    label: 'lifestyle',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
      </svg>
    ),
  },
  {
    label: 'stress',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    label: 'anxiety',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3a7 7 0 00-4 12.75V18a1 1 0 001 1h6a1 1 0 001-1v-2.25A7 7 0 0012 3z" />
      </svg>
    ),
  },
  {
    label: 'Psychologist',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5a6.5 6.5 0 00-6.5 6.5c0 2.35 1.24 4.41 3.1 5.56L9 19h6l.4-2.44A6.49 6.49 0 0018.5 11 6.5 6.5 0 0012 4.5z" />
      </svg>
    ),
  },
  {
    label: 'certain health conditions',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    label: 'other factors',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    ),
  },
];

const ROOT_CAUSE_STEPS = [
  {
    step: 'Step 1',
    title: "Find out what's going wrong",
    desc: "First, you need to find out what's going wrong. Then you can work on fixing it. And that's exactly why I created this 30-minute consultation.",
    highlight: false,
    delayClass: '',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      />
    ),
  },
  {
    step: 'Step 2',
    title: "Understand what's affecting you",
    desc: "During this private 1:1 consultation, we'll go through your situation and understand what might be affecting your sexual health.",
    highlight: false,
    delayClass: 'd1',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z"
      />
    ),
  },
  {
    step: 'Step 3',
    title: 'A proper, proven path to fix it',
    desc: "And I'll give you a proper, proven path to fix it.",
    highlight: true,
    delayClass: 'd2',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
];

export default function HowItWorksSection({ onOpenBooking }) {
  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10 reveal">
          <SectionEyebrow tone="teal">The Root-Cause Approach</SectionEyebrow>
          <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-4 leading-tight">
            The longer you ignore it, the longer you&apos;ll keep struggling{' '}
            <span className="text-grad">
              without knowing what&apos;s actually wrong
            </span>
          </h2>
        </div>

        {/* Scannable Cause Breakdown — Balanced 2-Column Split Layout */}
        <div className="max-w-5xl mx-auto mb-10 sm:mb-12 reveal">
          <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-card p-5 sm:p-8">
            <div
              className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-teal via-brand-gold to-brand-teal"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-brand-mint/70 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-stretch">
              {/* Left: Root-Cause Factor Matrix (2x3 / 3x2 — No Orphan Pill) */}
              <div className="lg:col-span-7 flex flex-col justify-between text-center lg:text-left">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-brand-ink leading-snug">
                    ED and PE can happen for different reasons.
                  </h3>
                  <p className="mt-1.5 text-[14px] sm:text-base text-brand-body font-medium">
                    It could be related to your:
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  {POSSIBLE_FACTORS.map(({ label, icon }) => (
                    <div
                      key={label}
                      className="group flex items-center gap-2.5 rounded-2xl border border-brand-teal/15 bg-brand-mint/50 px-3.5 py-3 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-teal/35 hover:bg-brand-mint/85 hover:shadow-soft"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-brand-teal border border-brand-teal/15 shadow-xs transition-colors group-hover:bg-brand-teal group-hover:text-white">
                        {icon}
                      </span>
                      <span className="text-xs sm:text-[13px] font-semibold text-brand-ink capitalize leading-snug">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Warning / Contrast Callout Card */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-rose-200/80 bg-gradient-to-br from-rose-50/75 via-white to-brand-mint/45 p-5 sm:p-6 shadow-soft text-left">
                <div className="flex items-start gap-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 border border-rose-200/80 mt-0.5"
                    aria-hidden="true"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                    </svg>
                  </span>
                  <p className="text-[14px] sm:text-[15px] text-brand-ink leading-relaxed font-medium">
                    And taking random supplements or trying another trick from YouTube will{' '}
                    <span className="font-bold text-rose-700 underline decoration-rose-500/80 decoration-2 underline-offset-4">
                      never solve the actual problem
                    </span>
                    .
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-rose-200/60">
                  <p className="inline-flex items-center gap-2 rounded-xl bg-brand-teal/10 border border-brand-teal/20 px-3.5 py-2 text-[13px] sm:text-sm font-bold text-brand-teal">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-teal shrink-0" aria-hidden="true" />
                    Because you don&apos;t even know what&apos;s causing it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Steps (Hover-only) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12 pt-2">
          {ROOT_CAUSE_STEPS.map((item) => (
            <div key={item.step} className={`reveal ${item.delayClass} flex`}>
              <article
                className={`group w-full text-left relative rounded-3xl p-6 sm:p-7 transition-all duration-300 flex flex-col shadow-card hover:shadow-soft hover:-translate-y-1 ${
                  item.highlight
                    ? 'bg-gradient-to-br from-white to-brand-goldLight/70 border border-amber-200/80 hover:border-brand-gold'
                    : 'bg-white border border-slate-200/80 hover:border-brand-teal'
                }`}
              >
                <div
                  className={`absolute -top-3.5 left-6 px-3.5 py-1 rounded-full text-white text-xs font-bold font-display shadow-sm ${
                    item.highlight ? 'bg-brand-gold' : 'bg-brand-teal'
                  }`}
                >
                  {item.step}
                </div>

                <div className="mt-2 mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                      item.highlight
                        ? 'bg-brand-goldLight text-[#8F5A0B] border border-amber-200 group-hover:bg-brand-gold group-hover:text-white group-hover:border-brand-gold'
                        : 'bg-brand-mint text-brand-teal group-hover:bg-brand-teal group-hover:text-white'
                    }`}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </svg>
                  </div>
                </div>

                <h3 className="font-display font-bold text-xl text-brand-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-brand-ink/85 text-sm sm:text-base leading-relaxed font-medium">
                  {item.desc}
                </p>
              </article>
            </div>
          ))}
        </div>

        <div className="text-center reveal">
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn btn-primary w-full sm:w-auto font-display font-bold text-base sm:text-lg px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-3"
          >
            <span>Find Out What&apos;s Causing My Problem</span>
            <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
