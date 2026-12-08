import { SectionEyebrow } from './Icons';

export default function AboutDoctorSection() {
  return (
    <section id="about-doctor" className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 reveal text-center lg:text-left">
            <SectionEyebrow tone="gold" className="mb-4">
              Meet Your Specialist
            </SectionEyebrow>

            <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink leading-tight mb-5">
              Meet{' '}
              <span className="underline decoration-brand-teal decoration-3 underline-offset-4">
                Dr. Aijaz
              </span>{' '}
              — Helping Indian Men Overcome{' '}
              <span className="underline decoration-brand-gold decoration-3 underline-offset-4">
                ED &amp; PE
              </span>{' '}
              Since 2015
            </h2>

            <div className="space-y-4 text-brand-body text-[15px] sm:text-lg leading-relaxed">
              <p>
                I&apos;m{' '}
                <strong className="text-brand-ink underline decoration-brand-teal/70 decoration-2 underline-offset-4">
                  Dr. Aijaz
                </strong>
                , and since{' '}
                <strong className="text-brand-ink underline decoration-brand-teal/70 decoration-2 underline-offset-4">
                  2015
                </strong>
                , I&apos;ve been helping people deal with their sexual health problems and improve
                their intimate lives.
              </p>
              <p>
                Over the years, I&apos;ve helped more than{' '}
                <strong className="text-brand-teal underline decoration-brand-teal decoration-2 underline-offset-4">
                  20,000 people
                </strong>{' '}
                with their concerns, including{' '}
                <span className="font-semibold text-brand-ink underline decoration-brand-teal/50 decoration-2 underline-offset-4">
                  erectile dysfunction
                </span>
                ,{' '}
                <span className="font-semibold text-brand-ink underline decoration-brand-teal/50 decoration-2 underline-offset-4">
                  premature ejaculation
                </span>
                , and other sexual health issues.
              </p>
              <p>
                My work was recognised with the{' '}
                <strong className="text-brand-gold underline decoration-brand-gold decoration-2 underline-offset-4">
                  Pride of Karnataka Award in 2025
                </strong>
                . I also hold a{' '}
                <strong className="text-brand-ink underline decoration-brand-teal/70 decoration-2 underline-offset-4">
                  PhD in Clinical Sexology
                </strong>
                .
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center justify-center lg:justify-start gap-2.5 px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl bg-brand-bg border border-slate-200/90 shadow-card hover:border-brand-teal/35 transition-all">
                <span className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-brand-ink flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"
                    />
                  </svg>
                </span>
                <span className="font-display font-bold text-brand-ink text-xs sm:text-sm leading-tight text-left">
                  PhD in Clinical Sexology
                </span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2.5 px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl bg-brand-mint border border-brand-teal/25 shadow-card hover:border-brand-teal/45 transition-all">
                <span className="w-8 h-8 rounded-xl bg-white border border-brand-teal/20 text-brand-teal flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </span>
                <span className="font-display font-bold text-brand-teal text-xs sm:text-sm leading-tight text-left">
                  20,000+ People Helped
                </span>
              </div>

              <div className="col-span-2 flex items-center justify-center gap-3 px-5 py-4 rounded-2xl bg-gradient-to-r from-brand-goldLight via-[#FEF9EE] to-brand-goldLight border border-amber-300/80 shadow-card hover:border-brand-gold transition-all">
                <span className="w-9 h-9 rounded-xl bg-white border border-amber-200 text-brand-gold flex items-center justify-center shrink-0 shadow-xs">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
                    />
                  </svg>
                </span>
                <span className="font-display font-extrabold text-brand-gold text-sm sm:text-base">
                  Pride of Karnataka Award 2025
                </span>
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
