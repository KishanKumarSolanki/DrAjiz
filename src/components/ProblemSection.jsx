import { SectionEyebrow } from './Icons';

const TRIED_SOLUTIONS = [
  {
    title: 'Delay sprays or numbing creams',
    subtitle: "(What's the point if I can't feel anything?)",
    delayClass: '',
  },
  {
    title: 'Capsules and tablets',
    subtitle: '(that give you 100 new diseases)',
    delayClass: 'd1',
  },
  {
    title: 'Online remedies',
    subtitle: 'Generic tricks that never fix the root cause.',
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
            You&apos;ve Tried Everything But Nothing Works
          </h2>
          <p className="text-brand-body text-[15px] sm:text-lg mt-4 leading-relaxed">
            You go on Google and YouTube looking for solutions. You watch videos, read articles,
            and try every trick you come across. You have probably tried these:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10">
          {TRIED_SOLUTIONS.map((item) => (
            <div
              key={item.title}
              className={`reveal ${item.delayClass} bg-rose-50/70 border border-rose-200/80 rounded-2xl p-5 sm:p-6 shadow-card flex md:block items-start gap-4`}
            >
              <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold shrink-0 md:mb-4">
                ✕
              </div>
              <div>
                <h3 className="font-display font-bold text-brand-ink text-base sm:text-lg mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-rose-900/80">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal max-w-3xl mx-auto rounded-3xl bg-brand-bg border border-slate-200/80 p-6 sm:p-8 text-center shadow-card">
          <p className="font-display font-bold text-brand-ink text-base sm:text-lg">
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
            <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Or</p>
            <p className="font-semibold text-brand-ink italic">
              &ldquo;Maybe the problem is with my wife.&rdquo;
            </p>
          </div>
          <div className="mt-6 inline-block bg-brand-ink text-white font-display font-bold text-[15px] sm:text-xl px-6 sm:px-7 py-4 rounded-2xl shadow-soft">
            But these are not true. You&apos;re just fooling yourself.
          </div>
        </div>
      </div>
    </section>
  );
}
