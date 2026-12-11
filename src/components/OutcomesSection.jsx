import { ArrowIcon, CheckIcon, SectionEyebrow } from './Icons';

const AFTER_CALL_OUTCOMES = [
  'Enjoy intimacy without constantly worrying about your erection.',
  'Stop wasting money on random products that may not help.',
  'Feel more confident about your intimate life.',
  'Satisfy your wife and enjoy a more fulfilling sex life together.',
  'Last longer in bed instead of ejaculating within the first few minutes.',
  'Enjoy foreplay and intercourse without worrying about your erection or ejaculation.',
  'No longer depend on intimacy delay sprays, numbing creams, or random pills.',
];

export default function OutcomesSection({ onOpenBooking }) {
  return (
    <section id="results" className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="reveal relative overflow-hidden bg-brand-mint border border-brand-teal/20 rounded-[28px] p-6 sm:p-12 shadow-soft">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-brand-teal/10 blur-3xl pointer-events-none" />
          <div className="relative text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <SectionEyebrow tone="teal">What You Can Gain</SectionEyebrow>
            <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-4 leading-tight">
              After the 30 minutes Call,{' '}
              <span className="text-grad">your life could look like this:</span>
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-10">
            {AFTER_CALL_OUTCOMES.map((outcome, index) => {
              const isLast = index === AFTER_CALL_OUTCOMES.length - 1;
              return (
                <div
                  key={outcome}
                  className={`bg-white rounded-2xl p-4 sm:p-5 border border-brand-teal/10 flex items-start gap-3.5 shadow-card ${
                    isLast ? 'md:col-span-2 md:justify-center md:items-center' : ''
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full bg-brand-teal text-white flex items-center justify-center shrink-0 mt-0.5 ${
                      isLast ? 'md:mt-0' : ''
                    }`}
                  >
                    <CheckIcon />
                  </span>
                  <p
                    className={`text-brand-ink font-medium text-[15px] ${
                      isLast ? 'md:text-center' : ''
                    }`}
                  >
                    {outcome}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="relative text-center">
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn btn-primary w-full sm:w-auto font-display font-bold text-base sm:text-lg px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-3"
            >
              <span>Take Back Control of My Sex Life</span>
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
