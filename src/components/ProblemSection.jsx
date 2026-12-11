import { SectionEyebrow } from './Icons';

const TRIED_SOLUTIONS = [
  {
    title: 'Delay sprays or numbing creams',
    subtitle: "(What's the point if I can't feel anything?)",
    image: '/images/problem-1.webp',
    alt: 'Unbranded delay spray bottle and numbing cream tube',
    delayClass: '',
  },
  {
    title: 'Capsules and tablets',
    subtitle: '(that give you 100 new diseases)',
    image: '/images/problem-2.webp',
    alt: 'Unlabelled capsules and tablets beside a pill bottle',
    delayClass: 'd1',
  },
  {
    title: 'Online remedies',
    subtitle: '',
    image: '/images/problem-3.webp',
    alt: 'Person browsing online remedies on a smartphone at night',
    delayClass: 'd2',
  },
];

export default function ProblemSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 reveal">
          <SectionEyebrow tone="rose">Why Quick Fixes Fail</SectionEyebrow>
          <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-4 leading-tight">
            You&apos;ve Tried Everything{' '}
            <span className="text-rose-600">But Nothing Works</span>
          </h2>
          <p className="text-brand-body text-[15px] sm:text-lg mt-4 leading-relaxed">
            You go on Google and YouTube looking for solutions. You watch videos, read articles,
            and try every trick you come across. You have probably tried these:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10">
          {TRIED_SOLUTIONS.map((item) => (
            <article
              key={item.title}
              className={`group reveal ${item.delayClass} overflow-hidden bg-rose-50/85 border border-rose-200/90 rounded-2xl sm:rounded-3xl shadow-card hover:border-rose-400/70 hover:shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col`}
            >
              {/* Top Red Accent Bar */}
              <div
                aria-hidden="true"
                className="h-1 w-full bg-gradient-to-r from-rose-500 via-rose-600 to-rose-400"
              />

              {/* Top Editorial Image with Subtle Red Overlay + Red X Badge */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-rose-950">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={640}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-rose-950/60 via-rose-900/15 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute top-3 left-3 w-8 h-8 rounded-xl bg-rose-600 text-white border border-rose-300/40 shadow-md flex items-center justify-center font-bold text-sm"
                >
                  ✕
                </div>
              </div>

              {/* Card Text */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <h3 className="font-display font-bold text-rose-950 text-base sm:text-lg mb-1">
                  {item.title}
                </h3>
                {item.subtitle && <p className="text-sm text-rose-800/85">{item.subtitle}</p>}
                <div className="mt-auto pt-4">
                  <div className="h-[2px] w-16 rounded-full bg-gradient-to-r from-rose-500/70 to-transparent" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal max-w-5xl mx-auto rounded-3xl bg-brand-bg border border-slate-200/85 overflow-hidden shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Image: Top on mobile, Right side on desktop */}
            <div className="order-1 lg:order-2 lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-full overflow-hidden bg-slate-900">
              <img
                src="/images/problem-callout.webp"
                alt="Man reflecting at a table beside unused remedy bottles"
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[center_20%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent"
              />
            </div>

            {/* Text Content: Below image on mobile, Left side on desktop */}
            <div className="order-2 lg:order-1 lg:col-span-7 p-6 sm:p-8 lg:p-10 text-center lg:text-left flex flex-col justify-center items-center lg:items-start">
              <p className="font-display font-bold text-brand-ink text-lg sm:text-xl">
                But nothing worked.
              </p>
              <p className="text-[15px] sm:text-lg text-brand-body leading-relaxed mt-2">
                And every time something doesn&apos;t work, you get even more frustrated.
              </p>
              <div className="mt-4 text-sm sm:text-base text-brand-body space-y-1">
                <p>You start thinking:</p>
                <p className="font-semibold text-brand-ink italic">
                  &ldquo;Maybe one day, it will be fixed.&rdquo;
                </p>
                <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                  Or
                </p>
                <p className="font-semibold text-brand-ink italic">
                  &ldquo;Maybe the problem is with my wife.&rdquo;
                </p>
              </div>
              <div className="mt-6 inline-block bg-brand-ink text-white font-display font-bold text-[15px] sm:text-lg px-6 sm:px-7 py-4 rounded-2xl shadow-soft">
                But these are not true. You&apos;re just fooling yourself.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
