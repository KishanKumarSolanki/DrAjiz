import { useAutoScrollLoop } from '../hooks/useAutoScrollLoop';
import { ArrowIcon } from './Icons';

const FEELING_ITEMS = [
  {
    num: '01',
    text: 'Frustrated with sexual problems such as premature ejaculation and erectile dysfunction?',
    image: '/images/feeling-1.webp',
    alt: 'Man sitting on bed feeling stressed and frustrated',
  },
  {
    num: '02',
    text: 'Challenged to enjoy sex as much as you want to?',
    image: '/images/feeling-2.webp',
    alt: 'Man standing thoughtfully near a window at dusk',
  },
  {
    num: '03',
    text: 'Afraid your sexual problems may damage your relationship?',
    image: '/images/feeling-3.webp',
    alt: 'Couple sitting apart on a sofa experiencing emotional distance',
  },
  {
    num: '04',
    text: 'Guilty and ashamed because you feel unable to satisfy your wife?',
    image: '/images/feeling-4.webp',
    alt: 'Man sitting quietly in deep thought and self-doubt',
  },
  {
    num: '05',
    text: "Avoiding intimacy because you're scared of experiencing the same problem again?",
    image: '/images/feeling-5.webp',
    alt: 'Man pausing hesitantly at a bedroom doorway at night',
  },
];

export default function SelfCheckSection({ onOpenBooking }) {
  const { trackRef, firstSetRef, pauseAutoScroll, scheduleResume } = useAutoScrollLoop(28);

  const renderCard = (item, idx, isDuplicate = false) => {
    const desktopLayoutClass =
      idx === 3
        ? 'lg:col-span-2 lg:col-start-2'
        : idx === 4
          ? 'lg:col-span-2 lg:col-start-4'
          : 'lg:col-span-2';

    return (
      <article
        key={`${item.num}-${isDuplicate ? 'dup' : 'orig'}`}
        className={`group relative overflow-hidden shrink-0 w-[76vw] max-w-[300px] sm:w-[320px] sm:max-w-none lg:w-auto rounded-2xl sm:rounded-[26px] bg-white border border-slate-200/85 shadow-card hover:border-brand-teal/40 hover:shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center ${
          isDuplicate ? '' : desktopLayoutClass
        }`}
      >
        {/* Top Editorial Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-mint">
          <img
            src={item.image}
            alt={isDuplicate ? '' : item.alt}
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent"
          />
        </div>

        {/* Card Body */}
        <div className="relative flex-1 w-full px-4 py-4 sm:px-7 sm:py-6 flex flex-col items-center">
          <p className="font-display font-bold text-brand-ink text-[15px] sm:text-[17px] leading-snug">
            {item.text}
          </p>

          {/* Bottom Subtle Accent Divider */}
          <div className="mt-auto pt-4 sm:pt-5 w-full flex justify-center">
            <div className="h-[2px] w-16 sm:w-20 rounded-full bg-gradient-to-r from-transparent via-brand-teal/45 to-transparent group-hover:via-brand-gold/80 transition-colors duration-300" />
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="relative py-16 sm:py-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-gradient-to-b from-brand-mint/80 to-transparent blur-3xl -z-10"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-9 sm:mb-12 reveal">
          <h2 className="font-display font-extrabold text-[28px] sm:text-4xl text-brand-ink tracking-tight">
            Are you <span className="text-grad">feeling…</span>
          </h2>
        </div>

        {/* Mobile-only continuous carousel; Desktop keeps 3-top + 2-bottom centered grid */}
        <div className="reveal">
          <div
            ref={trackRef}
            onMouseEnter={pauseAutoScroll}
            onMouseLeave={() => scheduleResume(250)}
            onTouchStart={pauseAutoScroll}
            onTouchEnd={() => scheduleResume(1200)}
            className="no-scrollbar flex overflow-x-auto pb-2 -mx-4 px-4 lg:overflow-visible lg:pb-0 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-6 lg:gap-6"
          >
            <div ref={firstSetRef} className="flex shrink-0 gap-3.5 pr-3.5 sm:gap-5 sm:pr-5 lg:contents">
              {FEELING_ITEMS.map((item, idx) => renderCard(item, idx, false))}
            </div>
            <div aria-hidden="true" className="flex shrink-0 gap-3.5 pr-3.5 sm:gap-5 sm:pr-5 lg:hidden">
              {FEELING_ITEMS.map((item, idx) => renderCard(item, idx, true))}
            </div>
          </div>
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
                {/* <ArrowIcon /> */}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
