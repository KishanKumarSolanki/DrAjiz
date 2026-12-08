import { ArrowIcon, SectionEyebrow } from './Icons';

const ROOT_CAUSE_STEPS = [
  {
    step: 'Step 1',
    title: "Find out what's going wrong",
    desc: "First, you need to find out what's going wrong. Then you can work on fixing it. And that's exactly why I created this 30-minute consultation.",
    highlight: false,
    delayClass: '',
  },
  {
    step: 'Step 2',
    title: "Understand what's affecting you",
    desc: "During this private 1:1 consultation, we'll go through your situation and understand what might be affecting your sexual health.",
    highlight: false,
    delayClass: 'd1',
  },
  {
    step: 'Step 3',
    title: 'A proper, proven path to fix it',
    desc: "And I'll give you a proper, proven path to fix it — built around your daily habits, symptoms, and underlying factors.",
    highlight: true,
    delayClass: 'd2',
  },
];

export default function HowItWorksSection({ onOpenBooking }) {
  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 reveal">
          <SectionEyebrow tone="teal">The Root-Cause Approach</SectionEyebrow>
          <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-4 leading-tight">
            The longer you ignore it, the longer you&apos;ll keep struggling without knowing
            what&apos;s actually wrong
          </h2>
          <p className="text-brand-body text-[15px] sm:text-lg mt-4 leading-relaxed">
            ED and PE can happen for different reasons. It could be related to your lifestyle,
            stress, anxiety, certain health conditions, or other factors. And taking random
            supplements or trying another trick from YouTube will never solve the actual problem.
            Because you don&apos;t even know what&apos;s causing it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12">
          {ROOT_CAUSE_STEPS.map((item) => (
            <div
              key={item.step}
              className={`reveal ${item.delayClass} relative rounded-3xl p-6 sm:p-7 shadow-card ${
                item.highlight
                  ? 'bg-gradient-to-br from-white to-brand-goldLight/60 border border-amber-200/70'
                  : 'bg-white border border-slate-200/80'
              }`}
            >
              <div
                className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-white text-xs font-bold font-display shadow-sm ${
                  item.highlight ? 'bg-brand-gold' : 'bg-brand-teal'
                }`}
              >
                {item.step}
              </div>
              <h3 className="font-display font-bold text-xl text-brand-ink mt-3 mb-2">
                {item.title}
              </h3>
              <p className="text-brand-body text-sm sm:text-base leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center reveal">
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn btn-primary w-full sm:w-auto font-display font-bold text-base sm:text-lg px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-3"
          >
            <span>Find Out What&apos;s Causing My Problem</span>
            <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
