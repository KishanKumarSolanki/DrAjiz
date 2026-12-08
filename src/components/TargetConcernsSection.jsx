import { SectionEyebrow } from './Icons';

const TARGET_CONCERNS = [
  {
    num: '01',
    title: 'Erectile Dysfunction (ED).',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    ),
  },
  {
    num: '02',
    title: 'Premature Ejaculation (PE).',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    num: '03',
    title: 'Performance Anxiety.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
      />
    ),
  },
  {
    num: '04',
    title: 'Fear of disappointing their partners',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    ),
  },
  {
    num: '05',
    title: 'Difficulty maintaining an erection during intercourse.',
    spanTwoOnMobile: true,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
      />
    ),
  },
];

export default function TargetConcernsSection() {
  return (
    <section id="who-is-it-for" className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 reveal">
          <SectionEyebrow tone="teal">Focused Support</SectionEyebrow>
          <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-4 leading-tight">
            Men aged 24–55 who struggle with sexual performance during intimacy with their partners.
          </h2>
          <p className="text-brand-body mt-3 text-[15px] sm:text-base font-medium">
            We&apos;re primarily targeting men experiencing:
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5">
          {TARGET_CONCERNS.map((item, idx) => (
            <div
              key={item.num}
              className={`reveal ${idx === 1 ? 'd1' : idx === 2 ? 'd2' : idx >= 3 ? 'd3' : ''} ${
                item.spanTwoOnMobile ? 'col-span-2 lg:col-span-1' : ''
              } bg-brand-bg rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-card hover:border-brand-teal/35 hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-center text-center`}
            >
              <div className="w-10 h-10 rounded-xl bg-brand-mint text-brand-teal flex items-center justify-center mb-3">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {item.icon}
                </svg>
              </div>
              <div className="text-[11px] font-bold text-brand-gold">{item.num}</div>
              <h3 className="font-display font-bold text-brand-ink text-sm sm:text-base leading-snug mt-0.5">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
