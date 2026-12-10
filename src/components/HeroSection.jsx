import { useEffect, useRef, useState } from 'react';

const HERO_BG_TOOLS = [
  {
    id: 'stethoscope',
    positionClass: 'flex top-8 left-[4%] sm:left-[6%]',
    floatDelay: '0s',
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 3.5v5a4.25 4.25 0 008.5 0v-5M4 3.5h1.5M11.5 3.5H13"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.75 12.75v2.75a5.25 5.25 0 0010.5 0v-3"
        />
        <circle cx="19.25" cy="10.25" r="2.25" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: 'pulse',
    positionClass: 'hidden lg:flex top-8 left-[44%]',
    floatDelay: '1.4s',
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
    id: 'timer',
    positionClass: 'flex top-12 right-[5%] sm:right-[7%]',
    floatDelay: '1.1s',
    icon: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 2h4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l3-3" />
        <circle cx="12" cy="14" r="8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: 'clipboard',
    positionClass: 'hidden md:flex top-[44%] left-[2.5%] xl:left-[4%]',
    floatDelay: '2.2s',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z"
      />
    ),
  },
  {
    id: 'shield',
    positionClass: 'flex bottom-28 left-[4%] sm:left-[7%]',
    floatDelay: '0.7s',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
      />
    ),
  },
  {
    id: 'guide',
    positionClass: 'hidden md:flex top-[46%] right-[2.5%] xl:right-[4%]',
    floatDelay: '1.8s',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
      />
    ),
  },
  {
    id: 'search',
    positionClass: 'flex bottom-28 right-[5%] sm:right-[7%]',
    floatDelay: '2.7s',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      />
    ),
  },
];

export default function HeroSection({ onOpenBooking }) {
  const [peopleHelped, setPeopleHelped] = useState(0);
  const [sinceYear, setSinceYear] = useState(2003);
  const [awardYear, setAwardYear] = useState(2013);
  const countersStartedRef = useRef(false);
  const metricsRef = useRef(null);
  const heroRef = useRef(null);
  const hoverLayerRef = useRef(null);

  const handleHeroMouseMove = (e) => {
    const heroEl = heroRef.current;
    const hoverEl = hoverLayerRef.current;
    if (!heroEl || !hoverEl) return;

    const rect = heroEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    hoverEl.style.setProperty('--hx', `${x}px`);
    hoverEl.style.setProperty('--hy', `${y}px`);
    hoverEl.style.setProperty('--hover-opacity', '1');
  };

  const handleHeroMouseLeave = () => {
    const hoverEl = hoverLayerRef.current;
    if (!hoverEl) return;
    hoverEl.style.setProperty('--hover-opacity', '0');
  };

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
    <section
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative isolate overflow-hidden"
    >
      {/* Background: Ambient Glows + Architectural Grid Lines + Hover Spotlight & Floating Clinical Tools */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gradient-to-b from-brand-mint to-transparent blur-3xl opacity-90" />
        <div className="absolute top-40 -right-24 w-72 h-72 rounded-full bg-amber-200/30 blur-3xl" />

        {/* Base Subtle Grid Lines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(14, 94, 94, 0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(14, 94, 94, 0.075) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 92% 85% at 50% 42%, #000 48%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 92% 85% at 50% 42%, #000 48%, transparent 100%)',
          }}
        />

        {/* Secondary Major Grid Lines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(201, 138, 43, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(201, 138, 43, 0.08) 1px, transparent 1px)',
            backgroundSize: '192px 192px',
            maskImage: 'radial-gradient(ellipse 88% 80% at 50% 42%, #000 40%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 88% 80% at 50% 42%, #000 40%, transparent 100%)',
          }}
        />

        {/* Base Floating Consultation Tools */}
        {HERO_BG_TOOLS.map((tool) => (
          <div
            key={tool.id}
            style={{ animationDelay: tool.floatDelay }}
            className={`hero-float absolute ${tool.positionClass} items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/55 backdrop-blur-xs border border-brand-teal/15 text-brand-teal/40 shadow-xs`}
          >
            <svg
              className="w-5 h-5 sm:w-5.5 sm:h-5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {tool.icon}
            </svg>
          </div>
        ))}

        {/* Interactive Hover Spotlight: Brightens Grid Lines + Tool Icons Under Cursor */}
        <div
          ref={hoverLayerRef}
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: 'var(--hover-opacity, 0)',
            maskImage:
              'radial-gradient(320px circle at var(--hx, 50%) var(--hy, 40%), #000 0%, transparent 72%)',
            WebkitMaskImage:
              'radial-gradient(320px circle at var(--hx, 50%) var(--hy, 40%), #000 0%, transparent 72%)',
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(320px circle at var(--hx, 50%) var(--hy, 40%), rgba(201, 138, 43, 0.14), rgba(14, 94, 94, 0.1) 48%, transparent 78%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(14, 94, 94, 0.24) 1px, transparent 1px), linear-gradient(to bottom, rgba(14, 94, 94, 0.24) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          {HERO_BG_TOOLS.map((tool) => (
            <div
              key={`${tool.id}-glow`}
              style={{ animationDelay: tool.floatDelay }}
              className={`hero-float absolute ${tool.positionClass} items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/95 border border-brand-gold/55 text-brand-gold shadow-[0_10px_28px_-6px_rgba(201,138,43,0.4)] scale-105`}
            >
              <svg
                className="w-5 h-5 sm:w-5.5 sm:h-5.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {tool.icon}
              </svg>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-x-12 lg:gap-y-10 items-center">
          {/* Left Side: Text */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 text-center lg:text-left">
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
            <p className="reveal d2 text-[15px] sm:text-lg text-brand-body font-medium leading-[1.7] max-w-2xl mx-auto lg:mx-0">
              In this{' '}
              <span className="text-grad font-bold">
                private, confidential 1:1 consultation
              </span>
              , I&apos;ll analyze your{' '}
              <span className="text-grad font-bold">
                daily habits, symptoms, and possible underlying factors
              </span>
              , then provide you with a{' '}
              <span className="text-grad font-bold">
                personalized guide
              </span>{' '}
              to help{' '}
              <span className="font-semibold text-brand-ink">
                improve your erections, last longer in bed, and enjoy a more satisfying intimate life
              </span>
              .
            </p>
          </div>

          {/* Hero CTA: below text on mobile, centered across full width below columns on desktop */}
          <div className="reveal d3 lg:col-span-12 lg:col-start-1 lg:row-start-2 flex flex-col items-center">
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn btn-primary w-full max-w-md sm:max-w-none sm:w-auto font-display font-bold text-[14.5px] min-[380px]:text-[15.5px] sm:text-lg px-5 sm:px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-2.5 sm:gap-3 text-center leading-snug"
            >
              <span>Yes, I Want to Improve My Sexual Performance</span>
            </button>
          </div>

          {/* Right Side: Premium Image Card */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 reveal d2">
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
