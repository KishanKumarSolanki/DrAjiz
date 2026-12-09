import { ArrowIcon } from './Icons';

const FEELING_ITEMS = [
  {
    num: '01',
    text: 'Frustrated with sexual problems such as PE and ED?',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" strokeLinecap="round" strokeLinejoin="round" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4.5" />
        <circle cx="12" cy="16" r="0.6" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    num: '02',
    text: 'Challenged to enjoy sex as much as you want to?',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
      />
    ),
  },
  {
    num: '03',
    text: 'Afraid your sexual problems may damage your relationship?',
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 12.572l-7.5 7.428-7.5-7.428A5 5 0 1112 6.006a5 5 0 117.5 6.572"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5l-1.5 3.5 2.5 2-1 3" />
      </>
    ),
  },
  {
    num: '04',
    text: 'Guilty and ashamed because you feel unable to satisfy your wife?',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z"
      />
    ),
  },
  {
    num: '05',
    text: "Avoiding intimacy because you're scared of experiencing the same problem again?",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
      />
    ),
  },
];

export default function SelfCheckSection({ onOpenBooking }) {
  return (
    <section className="relative py-16 sm:py-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-gradient-to-b from-brand-mint/80 to-transparent blur-3xl -z-10"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-9 sm:mb-12 reveal">
          <h2 className="font-display font-extrabold text-[28px] sm:text-4xl text-brand-ink tracking-tight">
            Are you feeling…
          </h2>
        </div>

        {/* 2 cards per row across mobile & desktop */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 reveal">
          {FEELING_ITEMS.map((item, idx) => {
            const isLast = idx === FEELING_ITEMS.length - 1;
            return (
              <article
                key={item.num}
                className={`group relative overflow-hidden rounded-2xl sm:rounded-[26px] bg-white border border-slate-200/85 shadow-card hover:border-brand-teal/40 hover:shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center ${
                  isLast ? 'col-span-2 sm:max-w-[calc(50%-0.75rem)] sm:mx-auto w-full' : ''
                }`}
              >
                {/* Top luxury gradient accent bar */}
                <div
                  aria-hidden="true"
                  className="h-1 w-full bg-gradient-to-r from-brand-teal via-[#1B8A86] to-brand-gold"
                />

                <div className="relative flex-1 w-full px-3.5 pt-5 pb-5 sm:px-7 sm:pt-8 sm:pb-7 flex flex-col items-center">
                  {/* Soft ambient glow behind top icon */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-brand-teal/10 blur-2xl group-hover:bg-brand-gold/15 transition-colors duration-300"
                  />

                  {/* Premium Top Icon Medallion */}
                  <div className="relative z-10 w-13 h-13 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#167A78] via-[#0E5E5E] to-[#083A3A] text-amber-200 border border-white/20 shadow-[0_12px_26px_-8px_rgba(14,94,94,0.55)] ring-4 ring-brand-mint flex items-center justify-center group-hover:scale-105 group-hover:from-[#C98A2B] group-hover:via-[#B87A1F] group-hover:to-[#945E11] group-hover:text-white group-hover:ring-brand-goldLight transition-all duration-300">
                    <svg
                      className="w-6 h-6 sm:w-7 sm:h-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </svg>
                  </div>

                  {/* Card Text */}
                  <p className="relative z-10 mt-4 sm:mt-5 font-display font-bold text-brand-ink text-[13.5px] sm:text-[17px] leading-snug">
                    {item.text}
                  </p>

                  {/* Bottom Subtle Accent Divider */}
                  <div className="relative z-10 mt-auto pt-4 sm:pt-5 w-full flex justify-center">
                    <div className="h-[2px] w-14 sm:w-20 rounded-full bg-gradient-to-r from-transparent via-brand-teal/45 to-transparent group-hover:via-brand-gold/80 transition-colors duration-300" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Callout card + CTA */}
        <div className="reveal mt-8 sm:mt-10 relative overflow-hidden rounded-3xl border border-brand-teal/20 bg-gradient-to-br from-brand-mint via-white to-brand-goldLight/60 p-6 sm:p-8 shadow-card">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-brand-teal/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-amber-200/40 blur-3xl pointer-events-none" />

          <div className="relative text-center">
            <p className="font-display font-bold text-brand-ink text-lg sm:text-2xl leading-snug">
              If you say “Yes” to any of these, then keep reading…
            </p>

            <div className="mt-5 sm:mt-6 flex flex-col items-center">
              <button
                type="button"
                onClick={onOpenBooking}
                className="btn btn-primary w-full sm:w-auto sm:min-w-[340px] font-display font-bold text-base sm:text-lg px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-3"
              >
                <span>Yes, I Want to Improve My Sexual Performance</span>
                <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
