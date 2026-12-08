import { SectionEyebrow } from './Icons';

const TARGET_CONCERNS = [
  {
    num: '01',
    title: 'Erectile Dysfunction (ED).',
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 12.572l-7.5 7.428-7.5-7.428A5 5 0 1112 6.006a5 5 0 117.5 6.572"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h4l2-3 3 6 2-3h7" />
      </>
    ),
  },
  {
    num: '02',
    title: 'Premature Ejaculation (PE).',
    icon: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 2h4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l3-3" />
        <circle cx="12" cy="14" r="8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    num: '03',
    title: 'Performance Anxiety.',
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.5 2A2.5 2.5 0 0112 4.5v15a2.5 2.5 0 01-4.96.44 2.5 2.5 0 01-2.96-3.08 3 3 0 01-.34-5.58 2.5 2.5 0 011.32-4.24 2.5 2.5 0 011.98-3A2.5 2.5 0 019.5 2z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M14.5 2A2.5 2.5 0 0012 4.5v15a2.5 2.5 0 004.96.44 2.5 2.5 0 002.96-3.08 3 3 0 00.34-5.58 2.5 2.5 0 00-1.32-4.24 2.5 2.5 0 00-1.98-3A2.5 2.5 0 0014.5 2z"
        />
      </>
    ),
  },
  {
    num: '04',
    title: 'Fear of disappointing their partners',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
      />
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
        d="M13 10V3L4 14h7v7l9-11h-7z"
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
              className={`group reveal ${idx === 1 ? 'd1' : idx === 2 ? 'd2' : idx >= 3 ? 'd3' : ''} ${
                item.spanTwoOnMobile ? 'col-span-2 lg:col-span-1' : ''
              } bg-brand-bg rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-card hover:bg-white hover:border-brand-teal/35 hover:shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center`}
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-brand-mint to-white border border-brand-teal/20 text-brand-teal flex items-center justify-center mb-4 shadow-xs group-hover:from-brand-teal group-hover:to-[#137575] group-hover:text-white group-hover:border-brand-teal group-hover:scale-105 group-hover:shadow-tealGlow transition-all duration-300">
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {item.icon}
                </svg>
              </div>
              <div className="text-xs font-extrabold tracking-wider text-brand-gold">{item.num}</div>
              <h3 className="font-display font-bold text-brand-ink text-sm sm:text-base leading-snug mt-1">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
