import { ArrowIcon, SectionEyebrow } from './Icons';

const AFTER_CALL_OUTCOMES = [
  {
    num: '01',
    text: 'Enjoy intimacy without constantly worrying about your erection.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    ),
  },
  {
    num: '02',
    text: 'Stop wasting money on random products that may not help.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
      />
    ),
  },
  {
    num: '03',
    text: 'Feel more confident about your intimate life.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
      />
    ),
  },
  {
    num: '04',
    text: 'Satisfy your wife and enjoy a more fulfilling sex life together.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
      />
    ),
  },
  {
    num: '05',
    text: 'Last longer in bed instead of ejaculating within the first few minutes.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    num: '06',
    text: 'Enjoy foreplay and intercourse without worrying about your erection or ejaculation.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
      />
    ),
  },
  {
    num: '07',
    text: 'No longer depend on intimacy delay sprays, numbing creams, or random pills.',
    featured: true,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
      />
    ),
  },
];

export default function OutcomesSection({ onOpenBooking }) {
  return (
    <section id="results" className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="reveal relative overflow-hidden bg-gradient-to-br from-[#EDF6F5] via-[#F7FBFA] to-[#FDF6E9] border border-brand-teal/20 rounded-[32px] p-5 sm:p-11 shadow-soft">
          {/* Top Gradient Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-teal via-[#1B8A86] to-brand-gold"
          />

          {/* Subtle Dot Texture & Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'radial-gradient(#0E5E5E 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand-teal/12 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-amber-200/35 blur-3xl pointer-events-none" />

          <div className="relative text-center max-w-2xl mx-auto mb-8 sm:mb-11">
            <SectionEyebrow tone="teal">What You Can Gain</SectionEyebrow>
            <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-4 leading-tight">
              After the 30 minutes Call,{' '}
              <span className="text-grad">your life could look like this:</span>
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-10">
            {AFTER_CALL_OUTCOMES.map((item) => (
              <article
                key={item.num}
                className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex items-start gap-4 shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300 ${
                  item.featured
                    ? 'md:col-span-2 md:items-center md:justify-center bg-gradient-to-r from-white via-[#FEF9EE] to-white border border-amber-200/90 hover:border-brand-gold/60'
                    : 'bg-white/95 border border-slate-200/80 hover:bg-white hover:border-brand-teal/35'
                }`}
              >
                {/* Left Vertical Accent Bar */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-1 transition-opacity duration-300 ${
                    item.featured
                      ? 'bg-gradient-to-b from-brand-gold to-[#945E11] opacity-90'
                      : 'bg-gradient-to-b from-brand-teal to-brand-gold opacity-55 group-hover:opacity-100'
                  }`}
                />

                {/* Subtle Corner Watermark Number */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute top-2.5 right-4 font-display font-extrabold text-2xl sm:text-3xl transition-colors duration-300 ${
                    item.featured
                      ? 'text-brand-gold/[0.12]'
                      : 'text-brand-teal/[0.06] group-hover:text-brand-gold/[0.14]'
                  }`}
                >
                  {item.num}
                </span>

                {/* Luxury Ringed Icon Medallion */}
                <div
                  className={`relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 ${
                    item.featured
                      ? 'bg-gradient-to-br from-[#C98A2B] via-[#B87A1F] to-[#945E11] text-white ring-4 ring-brand-goldLight shadow-[0_10px_22px_-8px_rgba(201,138,43,0.55)]'
                      : 'bg-gradient-to-br from-[#167A78] via-[#0E5E5E] to-[#083A3A] text-amber-200 ring-4 ring-brand-mint shadow-[0_10px_22px_-8px_rgba(14,94,94,0.48)] group-hover:from-[#C98A2B] group-hover:via-[#B87A1F] group-hover:to-[#945E11] group-hover:text-white group-hover:ring-brand-goldLight'
                  }`}
                >
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                </div>

                <div className="relative z-10 min-w-0 pr-6 sm:pr-8">
                  <p className="font-display font-semibold text-brand-ink text-[15px] sm:text-base leading-snug">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="relative text-center">
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn btn-primary w-full sm:w-auto font-display font-bold text-base sm:text-lg px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-3"
            >
              <span>Take Back Control of My Sex Life</span>
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
