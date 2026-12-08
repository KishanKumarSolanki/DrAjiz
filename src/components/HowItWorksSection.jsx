import { useState } from 'react';
import { ArrowIcon, SectionEyebrow } from './Icons';

const POSSIBLE_FACTORS = [
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    detail: 'Sleep quality, daily routine, smoking, alcohol, and physical activity directly affect stamina and blood flow.',
  },
  {
    id: 'stress',
    label: 'Stress',
    detail: 'Work pressure and chronic mental fatigue raise stress hormones that interfere with normal sexual response.',
  },
  {
    id: 'anxiety',
    label: 'Anxiety',
    detail: 'Fear of failing in bed triggers a nervous cycle that causes you to lose control or erection mid-way.',
  },
  {
    id: 'health',
    label: 'Certain Health Conditions',
    detail: 'Blood sugar, blood pressure, hormonal balance, or circulation issues often show up first in sexual health.',
  },
  {
    id: 'other',
    label: 'Other Factors',
    detail: 'Past failed remedies, relationship tension, or unrealistic expectations can silently compound the issue.',
  },
];

const ROOT_CAUSE_STEPS = [
  {
    step: 'Step 1',
    title: "Find out what's going wrong",
    desc: "First, you need to find out what's going wrong. Then you can work on fixing it. And that's exactly why I created this 30-minute consultation.",
    highlight: false,
    delayClass: '',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      />
    ),
  },
  {
    step: 'Step 2',
    title: "Understand what's affecting you",
    desc: "During this private 1:1 consultation, we'll go through your situation and understand what might be affecting your sexual health.",
    highlight: false,
    delayClass: 'd1',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z"
      />
    ),
  },
  {
    step: 'Step 3',
    title: 'A proper, proven path to fix it',
    desc: "And I'll give you a proper, proven path to fix it — built around your daily habits, symptoms, and underlying factors.",
    highlight: true,
    delayClass: 'd2',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
];

export default function HowItWorksSection({ onOpenBooking }) {
  const [selectedFactor, setSelectedFactor] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const currentFactor = POSSIBLE_FACTORS[selectedFactor];

  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12 reveal">
          <SectionEyebrow tone="teal">The Root-Cause Approach</SectionEyebrow>
          <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-4 leading-tight">
            The longer you ignore it, the longer you&apos;ll keep struggling{' '}
            <span className="underline decoration-brand-teal decoration-3 underline-offset-4">
              without knowing what&apos;s actually wrong
            </span>
          </h2>

          {/* Scannable & Interactive Cause Breakdown */}
          <div className="mt-6 rounded-3xl bg-white border border-slate-200/80 shadow-card p-5 sm:p-7 text-center">
            <p className="text-[15px] sm:text-lg font-semibold text-brand-ink">
              ED and PE can happen for different reasons. It could be related to your:
            </p>

            {/* Interactive Factor Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {POSSIBLE_FACTORS.map((factor, idx) => {
                const isSelected = selectedFactor === idx;
                return (
                  <button
                    key={factor.id}
                    type="button"
                    onClick={() => setSelectedFactor(idx)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-brand-teal text-white border-brand-teal shadow-tealGlow scale-[1.03]'
                        : 'bg-brand-bg text-brand-ink border-slate-200 hover:border-brand-teal/40 hover:bg-brand-mint/60'
                    }`}
                  >
                    {factor.label}
                  </button>
                );
              })}
            </div>

            {/* Live Selected Factor Insight */}
            <div className="mt-5 rounded-2xl bg-brand-mint/75 border border-brand-teal/20 px-5 py-4 sm:px-7 sm:py-5 text-[15px] sm:text-lg text-brand-ink font-medium leading-relaxed shadow-xs">
              <span className="font-display font-bold text-brand-teal">
                {currentFactor.label}:
              </span>{' '}
              {currentFactor.detail}
            </div>

            {/* <div className="mt-4 pt-4 border-t border-slate-200/80">
              <p className="text-[14px] sm:text-base text-brand-ink leading-relaxed">
                And taking random supplements or trying another trick from YouTube will{' '}
                <span className="font-bold underline decoration-rose-500 decoration-2 underline-offset-4">
                  never solve the actual problem
                </span>
                .{' '}
                <span className="font-bold underline decoration-brand-teal decoration-2 underline-offset-4">
                  Because you don&apos;t even know what&apos;s causing it.
                </span>
              </p>
            </div> */}
          </div>
        </div>

        {/* Interactive 3 Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12 pt-2">
          {ROOT_CAUSE_STEPS.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <div key={item.step} className={`reveal ${item.delayClass} flex`}>
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-pressed={isActive}
                  className={`w-full text-left relative rounded-3xl p-6 sm:p-7 transition-all duration-300 cursor-pointer flex flex-col ${
                    item.highlight
                      ? 'bg-gradient-to-br from-white to-brand-goldLight/70'
                      : 'bg-white'
                  } ${
                    isActive
                      ? item.highlight
                        ? 'border-2 border-brand-gold shadow-soft -translate-y-1'
                        : 'border-2 border-brand-teal shadow-soft -translate-y-1'
                      : item.highlight
                        ? 'border border-amber-200/80 shadow-card hover:-translate-y-0.5'
                        : 'border border-slate-200/80 shadow-card hover:-translate-y-0.5'
                  }`}
                >
                  <div
                    className={`absolute -top-3.5 left-6 px-3.5 py-1 rounded-full text-white text-xs font-bold font-display shadow-sm ${
                      item.highlight ? 'bg-brand-gold' : 'bg-brand-teal'
                    }`}
                  >
                    {item.step}
                  </div>

                  <div className="mt-2 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        item.highlight
                          ? 'bg-brand-goldLight text-brand-gold border border-amber-200'
                          : isActive
                            ? 'bg-brand-teal text-white'
                            : 'bg-brand-mint text-brand-teal'
                      }`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </svg>
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl text-brand-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="text-brand-ink/85 text-sm sm:text-base leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </button>
              </div>
            );
          })}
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
