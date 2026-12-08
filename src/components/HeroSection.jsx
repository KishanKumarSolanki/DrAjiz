import { useEffect, useRef, useState } from 'react';
import { ArrowIcon, CheckIcon } from './Icons';

const HERO_BADGES = [
  'Fully confidential',
  'From home, on call',
  'No injections',
  'No awkward clinic visits',
];

export default function HeroSection({ onOpenBooking }) {
  const [peopleHelped, setPeopleHelped] = useState(0);
  const [sinceYear, setSinceYear] = useState(2003);
  const [awardYear, setAwardYear] = useState(2013);
  const countersStartedRef = useRef(false);
  const metricsRef = useRef(null);

  useEffect(() => {
    const targetEl = metricsRef.current;
    if (!targetEl) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || countersStartedRef.current) return;
          countersStartedRef.current = true;

          const startTime = performance.now();
          const duration = 1400;

          const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setPeopleHelped(Math.floor(20000 * eased));
            setSinceYear(Math.floor(2003 + (2015 - 2003) * eased));
            setAwardYear(Math.floor(2013 + (2025 - 2013) * eased));

            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(targetEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gradient-to-b from-brand-mint to-transparent blur-3xl opacity-90" />
        <div className="absolute top-40 -right-24 w-72 h-72 rounded-full bg-amber-200/30 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(#0E5E5E 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Text + CTA */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-teal/20 shadow-card text-[11px] sm:text-sm font-semibold text-brand-teal mb-5">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-brand-gold" />
              </span>
              Men aged 24–55 &middot; Private 1:1 Consultation
            </div>

            <h1 className="reveal d1 font-display font-extrabold text-brand-ink text-[28px] leading-[1.16] sm:text-4xl lg:text-[42px] xl:text-[46px] tracking-tight mb-5">
              The 30-Minute Root-Cause Consultation That Helps Indian Men{' '}
              <span className="text-grad">
                Fix Erectile Dysfunction and Premature Ejaculation Forever
              </span>{' '}
              Without Injections Or Awkward Clinic Visits.
            </h1>
            <p className="reveal d2 text-[15px] sm:text-lg text-brand-ink font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-7">
              In this{' '}
              <span className="font-semibold underline decoration-brand-teal decoration-2 underline-offset-4">
                private, confidential 1:1 consultation
              </span>
              , I&apos;ll analyze your{' '}
              <span className="font-semibold underline decoration-brand-teal/80 decoration-2 underline-offset-4">
                daily habits, symptoms, and possible underlying factors
              </span>
              , then provide you with a{' '}
              <span className="font-semibold underline decoration-brand-gold decoration-2 underline-offset-4">
                personalized guide
              </span>{' '}
              to help{' '}
              <span className="font-semibold underline decoration-brand-teal decoration-2 underline-offset-4">
                improve your erections, last longer in bed, and enjoy a more satisfying intimate life
              </span>
              .
            </p>

            {/* <ul className="reveal d2 grid grid-cols-2 sm:flex sm:flex-wrap justify-center lg:justify-start gap-2.5 max-w-xl sm:max-w-none mx-auto lg:mx-0 mb-8 text-left">
              {HERO_BADGES.map((label) => (
                <li
                  key={label}
                  className="flex items-center gap-2 text-[13px] sm:text-sm font-medium text-brand-ink bg-white/85 border border-slate-200/90 rounded-xl px-3.5 py-2.5 shadow-card"
                >
                  <span className="w-5 h-5 rounded-full bg-brand-mint text-brand-teal flex items-center justify-center shrink-0">
                    <CheckIcon className="w-3 h-3" />
                  </span>
                  {label}
                </li>
              ))}
            </ul> */}

            
          </div>

          {/* Right Side: Premium Image Card */}
          <div className="lg:col-span-5 reveal d2">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div className="absolute -inset-3 bg-gradient-to-br from-brand-teal/20 via-transparent to-amber-300/25 rounded-[32px] blur-xl" />
              <div className="relative glass rounded-[28px] p-3 shadow-soft border border-white">
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#F0F7F6] via-white to-[#FDF6E9] border-2 border-dashed border-brand-teal/25 flex flex-col items-center justify-center p-6 text-center">
                  <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage: 'radial-gradient(#0E5E5E 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }}
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full border border-brand-teal/15 shadow-card text-[11px] font-semibold text-brand-ink">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      1:1 Private Call
                    </span>
                    <span className="bg-brand-goldLight/95 backdrop-blur px-3 py-1.5 rounded-full border border-amber-200/80 shadow-card text-[11px] font-bold text-brand-gold">
                      PhD Clinical Sexology
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-24 h-24 rounded-3xl bg-brand-teal/10 text-brand-teal border border-brand-teal/20 flex items-center justify-center mb-4 shadow-sm">
                      <svg
                        className="w-12 h-12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                        />
                      </svg>
                    </div>
                    <p className="font-display font-bold text-brand-ink text-base sm:text-lg">
                      Add Dr. Aijaz&apos;s Hero Photo
                    </p>
                    <p className="text-xs sm:text-sm text-brand-body mt-1 max-w-[220px]">
                      Replace this card with your portrait or consultation image
                    </p>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 shadow-card text-left flex items-center justify-between gap-3">
                    <div>
                      <div className="font-display font-extrabold text-brand-ink text-sm sm:text-base">
                        Dr. Aijaz
                      </div>
                      <div className="text-xs font-medium text-brand-teal">
                        Helping Men Since 2015 &middot; 20,000+ Guided
                      </div> 
                    </div>
                    <div className="shrink-0 px-2.5 py-1.5 rounded-xl bg-brand-mint text-brand-teal font-display font-bold text-xs">
                      30 Min
                    </div>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero CTA (Centered on desktop, same position on mobile across all phones) */}
        <div className="reveal d3 mt-8 sm:mt-10 flex flex-col items-center">
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn btn-primary w-full max-w-md sm:max-w-none sm:w-auto font-display font-bold text-[14.5px] min-[380px]:text-[15.5px] sm:text-lg px-5 sm:px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-2.5 sm:gap-3 text-center leading-snug"
          >
            <span>Yes, I Want to Improve My Sexual Performance</span>
            <ArrowIcon />
          </button>
          {/* <p className="mt-3 text-xs sm:text-sm text-slate-500 font-medium">
            Takes less than a minute to request &middot; Reply on WhatsApp
          </p> */}
        </div>

        {/* Metrics */}
        <div
          id="trust-metrics"
          ref={metricsRef}
          className="reveal d3 mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          <div className="glass rounded-2xl p-4 sm:p-5 border border-white shadow-card">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-brand-teal">
              {peopleHelped.toLocaleString('en-IN')}+
            </div>
            <div className="text-[11px] sm:text-sm font-medium text-brand-body mt-1">
              People helped
            </div>
          </div>
          <div className="glass rounded-2xl p-4 sm:p-5 border border-white shadow-card">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-brand-teal">
              Since {sinceYear}
            </div>
            <div className="text-[11px] sm:text-sm font-medium text-brand-body mt-1">
              Clinical experience
            </div>
          </div>
          <div className="glass rounded-2xl p-4 sm:p-5 border border-white shadow-card">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-brand-ink">
              PhD
            </div>
            <div className="text-[11px] sm:text-sm font-medium text-brand-body mt-1">
              Clinical Sexology
            </div>
          </div>
          <div className="rounded-2xl p-4 sm:p-5 border border-amber-200/80 shadow-card bg-gradient-to-br from-white to-brand-goldLight">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-brand-gold">
              {awardYear}
            </div>
            <div className="text-[11px] sm:text-sm font-medium text-brand-body mt-1">
              Pride of Karnataka Award
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
