import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_META } from '../data/googleReviews';
import { useAutoScrollLoop } from '../hooks/useAutoScrollLoop';

function GoogleLogo({ className = 'w-4 h-4 shrink-0' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.25 0-6.01-2.19-6.99-5.14H1.01v3.14C3.05 21.22 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.01 14.03a7.17 7.17 0 0 1 0-4.06V6.83H1.01a12.01 12.01 0 0 0 0 10.34l4-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.78 1.01 6.83l4 3.14C5.99 6.94 8.75 4.75 12 4.75Z"
      />
    </svg>
  );
}

function StarRow({ count = 5 }) {
  return (
    <div role="img" className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, idx) => (
        <svg
          key={idx}
          className="w-4 h-4 text-[#FABB05]"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[1][0] || ''}`.toUpperCase();
}

export default function GoogleReviewsSection() {
  const { trackRef, firstSetRef, pauseAutoScroll, scheduleResume } = useAutoScrollLoop(28);

  const renderReviewCard = (review, isDuplicate = false) => (
    <article
      key={`${review.id}-${isDuplicate ? 'dup' : 'orig'}`}
      className="shrink-0 w-[290px] sm:w-[330px] lg:w-[355px] bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/85 shadow-card hover:border-brand-teal/35 hover:shadow-soft transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-teal to-[#167A78] text-white font-display font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
              {getInitials(review.author)}
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-bold text-brand-ink text-sm truncate">
                {review.author}
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">{review.relativeTime}</p>
            </div>
          </div>
          <GoogleLogo className="w-4 h-4 shrink-0 mt-0.5" />
        </div>

        <div className="mt-3.5">
          <StarRow count={review.rating} />
        </div>

        <p className="mt-3 text-[13.5px] sm:text-sm text-brand-body leading-relaxed">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold">
        <span className="text-brand-teal">Verified Google Review</span>
        <span className="text-[#8F5A0B]">{review.rating}.0 ★</span>
      </div>
    </article>
  );

  return (
    <section className="py-14 sm:py-20 bg-brand-bg overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header + Official Google Rating Summary */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9 sm:mb-11 reveal">
          <div className="text-center md:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-card text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink">
              <GoogleLogo className="w-3.5 h-3.5" />
              <span>Google Reviews</span>
            </div>
            <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-4 leading-tight">
              Rated{' '}
              <span className="text-grad">
                {GOOGLE_REVIEWS_META.rating} / 5
              </span>{' '}
              by{' '}
              <span className="text-brand-teal">
                {GOOGLE_REVIEWS_META.totalReviews}+ Patients
              </span>{' '}
              on Google
            </h2>
          </div>

          <a
            href={GOOGLE_REVIEWS_META.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-center md:self-auto inline-flex items-center gap-3 rounded-2xl bg-white border border-slate-200/90 px-4 py-3 shadow-card hover:border-brand-teal/40 hover:shadow-soft transition-all"
          >
            <GoogleLogo className="w-5 h-5" />
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-brand-ink text-sm">
                  {GOOGLE_REVIEWS_META.rating}
                </span>
                <StarRow count={5} />
              </div>
              <div className="text-[11px] font-medium text-brand-teal">
                View all {GOOGLE_REVIEWS_META.totalReviews} reviews on Google &rarr;
              </div>
            </div>
          </a>
        </div>

        {/* Continuous Seamless Loop of 12 Real Google Reviews */}
        <div className="reveal relative">
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-brand-bg to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-brand-bg to-transparent z-10"
          />
          <div
            ref={trackRef}
            onMouseEnter={pauseAutoScroll}
            onMouseLeave={() => scheduleResume(250)}
            onTouchStart={pauseAutoScroll}
            onTouchEnd={() => scheduleResume(1200)}
            className="no-scrollbar flex overflow-x-auto py-2 -mx-4 px-4 md:mx-0 md:px-0"
          >
            <div ref={firstSetRef} className="flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5">
              {GOOGLE_REVIEWS.map((review) => renderReviewCard(review, false))}
            </div>
            <div aria-hidden="true" className="flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5">
              {GOOGLE_REVIEWS.map((review) => renderReviewCard(review, true))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
