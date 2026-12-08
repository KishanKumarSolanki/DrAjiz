import { SectionEyebrow } from './Icons';

export default function AboutDoctorSection() {
  return (
    <section id="about-doctor" className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 reveal">
          <SectionEyebrow tone="gold" className="mb-4">
          Your Specialist
          </SectionEyebrow>

          <h2 className="font-display font-extrabold text-[34px] sm:text-5xl text-brand-ink leading-tight">
            Meet{' '}
            <span className="text-grad underline decoration-brand-teal/70 decoration-4 underline-offset-8 [text-decoration-skip-ink:none]">
              Dr. Aijaz
            </span>
          </h2>
          <p className="font-display font-bold text-lg sm:text-2xl text-brand-ink/85 mt-3 leading-snug">
            Helping Indian Men Overcome{' '}
            <span className="underline decoration-brand-gold decoration-3 underline-offset-4">
              ED &amp; PE
            </span>{' '}
            Since 2015
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 reveal">

            <div className="space-y-3.5 text-left">
              {/* Paragraph 1 Card */}
              <div className="group rounded-2xl bg-brand-bg/90 border border-slate-200/90 p-4 sm:p-5 shadow-card hover:bg-white hover:border-brand-teal/35 hover:shadow-soft transition-all duration-300 flex items-start gap-3.5 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-brand-mint border border-brand-teal/20 text-brand-teal flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-teal mb-1">
                    Clinical Practice Since 2015
                  </div>
                  <p className="text-brand-ink/90 text-[14.5px] sm:text-base leading-relaxed font-medium">
                    I&apos;m{' '}
                    <strong className="text-brand-ink underline decoration-brand-teal/80 decoration-2 underline-offset-4">
                      Dr. Aijaz
                    </strong>
                    , and since{' '}
                    <strong className="text-brand-ink underline decoration-brand-teal/80 decoration-2 underline-offset-4">
                      2015
                    </strong>
                    , I&apos;ve been helping people deal with their sexual health problems and
                    improve their intimate lives.
                  </p>
                </div>
              </div>

              {/* Paragraph 2 Card */}
              <div className="group rounded-2xl bg-brand-bg/90 border border-slate-200/90 p-4 sm:p-5 shadow-card hover:bg-white hover:border-brand-teal/35 hover:shadow-soft transition-all duration-300 flex items-start gap-3.5 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-brand-mint border border-brand-teal/20 text-brand-teal flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-teal mb-1">
                    20,000+ People Helped
                  </div>
                  <p className="text-brand-ink/90 text-[14.5px] sm:text-base leading-relaxed font-medium">
                    Over the years, I&apos;ve helped more than{' '}
                    <strong className="text-brand-teal underline decoration-brand-teal decoration-2 underline-offset-4">
                      20,000 people
                    </strong>{' '}
                    with their concerns, including{' '}
                    <span className="font-semibold text-brand-ink underline decoration-brand-teal/60 decoration-2 underline-offset-4">
                      erectile dysfunction
                    </span>
                    ,{' '}
                    <span className="font-semibold text-brand-ink underline decoration-brand-teal/60 decoration-2 underline-offset-4">
                      premature ejaculation
                    </span>
                    , and other sexual health issues.
                  </p>
                </div>
              </div>

              {/* Paragraph 3 Card */}
              <div className="group rounded-2xl bg-gradient-to-br from-brand-goldLight/80 via-[#FEF9EE] to-white border border-amber-200/90 p-4 sm:p-5 shadow-card hover:border-brand-gold hover:shadow-soft transition-all duration-300 flex items-start gap-3.5 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-amber-200 text-brand-gold flex items-center justify-center shrink-0 mt-0.5 shadow-xs group-hover:bg-brand-gold group-hover:text-white transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold mb-1">
                    Award &amp; PhD Credentials
                  </div>
                  <p className="text-brand-ink/90 text-[14.5px] sm:text-base leading-relaxed font-medium">
                    My work was recognised with the{' '}
                    <strong className="text-brand-gold underline decoration-brand-gold decoration-2 underline-offset-4">
                      Pride of Karnataka Award in 2025
                    </strong>
                    . I also hold a{' '}
                    <strong className="text-brand-ink underline decoration-brand-teal/80 decoration-2 underline-offset-4">
                      PhD in Clinical Sexology
                    </strong>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 reveal d2">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {/* Dr. Aijaz's Pic */}
              <div className="col-span-2 sm:col-span-1 sm:row-span-2 relative rounded-3xl overflow-hidden bg-brand-mint border-2 border-dashed border-brand-teal/30 min-h-[260px] sm:min-h-[380px] flex items-center justify-center">
                <div className="text-center px-4 pb-14">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-3">
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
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
                  <p className="font-display font-bold text-brand-teal text-sm">
                    Add Dr. Aijaz&apos;s Pic
                  </p>
                  <p className="text-xs text-brand-body mt-1">Portrait photo slot</p>
                </div>
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur px-3.5 py-2.5 rounded-xl shadow-card">
                  <div className="text-[11px] font-bold text-brand-teal uppercase">
                    Photo Slot 1
                  </div>
                  <div className="text-sm font-display font-bold text-brand-ink">
                    Dr. Aijaz&apos;s Pic
                  </div>
                </div>
              </div>

              {/* Images of Award */}
              <div className="relative rounded-3xl overflow-hidden bg-brand-goldLight/60 border-2 border-dashed border-brand-gold/40 min-h-[160px] sm:min-h-[184px] flex items-center justify-center">
                <div className="text-center px-3 pb-12">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-brand-gold/15 text-brand-gold flex items-center justify-center mb-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
                      />
                    </svg>
                  </div>
                  <p className="font-display font-bold text-brand-gold text-xs">
                    Add Images of Award
                  </p>
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-white/95 px-3 py-2 rounded-xl shadow-card">
                  <div className="text-[10px] font-bold text-brand-gold uppercase">
                    Photo Slot 2
                  </div>
                  <div className="text-xs font-display font-bold text-brand-ink">
                    Pride of Karnataka Award 2025
                  </div>
                </div>
              </div>

              {/* Clinical Pic */}
              <div className="relative rounded-3xl overflow-hidden bg-brand-mint/70 border-2 border-dashed border-brand-teal/30 min-h-[160px] sm:min-h-[184px] flex items-center justify-center">
                <div className="text-center px-3 pb-12">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-brand-teal/15 text-brand-teal flex items-center justify-center mb-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                      />
                    </svg>
                  </div>
                  <p className="font-display font-bold text-brand-teal text-xs">
                    Add Clinical Pic
                  </p>
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-white/95 px-3 py-2 rounded-xl shadow-card">
                  <div className="text-[10px] font-bold text-brand-teal uppercase">
                    Photo Slot 3
                  </div>
                  <div className="text-xs font-display font-bold text-brand-ink">
                    Clinical Pic
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
