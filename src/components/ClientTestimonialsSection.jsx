import { useEffect, useRef } from 'react';
import { CLIENT_TESTIMONIALS } from '../data/testimonials';
import { SectionEyebrow } from './Icons';

export default function ClientTestimonialsSection({ onOpenVideo }) {
  const trackRef = useRef(null);
  const firstSetRef = useRef(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet) return undefined;

    let rafId = 0;
    let lastTime = performance.now();
    let floatScroll = track.scrollLeft;

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const loopWidth = firstSet.offsetWidth;
      const isScrollable = track.scrollWidth > track.clientWidth + 4 && loopWidth > 0;

      if (isScrollable && !pausedRef.current) {
        floatScroll += 34 * dt; // Smooth continuous loop

        if (floatScroll >= loopWidth) {
          floatScroll -= loopWidth;
        }
        track.scrollLeft = floatScroll;
      } else {
        floatScroll = track.scrollLeft;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseAutoScroll = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    pausedRef.current = true;
  };

  const scheduleResume = (delayMs = 1200) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, delayMs);
  };

  const renderCard = (item, idx, isDuplicate = false) => (
    <button
      key={`${item.id}-${isDuplicate ? 'dup' : 'orig'}`}
      type="button"
      tabIndex={isDuplicate ? -1 : undefined}
      onClick={() => onOpenVideo(idx)}
      className="shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] text-left group bg-brand-bg rounded-3xl overflow-hidden border border-slate-200/80 shadow-card cursor-pointer active:scale-[0.99] transition-all md:hover:-translate-y-1 flex flex-col"
    >
      {/* Portrait-friendly full-bleed video frame */}
      <div className="relative aspect-[4/5] w-full bg-slate-900 overflow-hidden flex items-center justify-center">
        <video
          src={item.videoSrc}
          preload="metadata"
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-slate-950/35" />

        <div className="relative z-10 play-ring w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 text-brand-teal flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
          <svg className="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>

        <span className="absolute top-3.5 left-3.5 z-10 text-[11px] font-semibold bg-black/55 backdrop-blur text-white px-3 py-1 rounded-full border border-white/15">
          Client Story
        </span>
        <span className="absolute bottom-3.5 right-3.5 z-10 text-[11px] font-semibold bg-black/55 backdrop-blur text-white px-3 py-1 rounded-full border border-white/15">
          Tap to watch
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between w-full">
        <div>
          <span
            className={`inline-block text-[11px] font-bold uppercase tracking-wider ${item.badgeColor}`}
          >
            {item.badge}
          </span>
          <h3 className="font-display font-bold text-brand-ink text-base sm:text-lg mt-1">
            {item.title}
          </h3>
          <p className="text-sm text-brand-body mt-1.5 leading-relaxed">{item.subtitle}</p>
        </div>
        <div className="mt-4 pt-3 border-t border-slate-200/70 text-xs font-semibold text-brand-teal flex items-center justify-between">
          <span>Watch Full Video</span>
          <span aria-hidden="true">&rarr;</span>
        </div>
      </div>
    </button>
  );

  return (
    <section className="py-16 sm:py-24 bg-white border-y border-slate-200/70 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 reveal">
          <SectionEyebrow tone="teal">Client Testimonials</SectionEyebrow>
          <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-4">
            Real Stories From Clients Who Took Control
          </h2>
          <p className="text-brand-body text-sm sm:text-base mt-3">
            Hear directly from men who found the root cause and transformed their intimate life.
          </p>
        </div>

        {/* Continuous seamless infinite loop across mobile & desktop */}
        <div className="reveal">
          <div
            ref={trackRef}
            onMouseEnter={pauseAutoScroll}
            onMouseLeave={() => scheduleResume(250)}
            onTouchStart={pauseAutoScroll}
            onTouchEnd={() => scheduleResume(1200)}
            className="no-scrollbar flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0"
          >
            <div ref={firstSetRef} className="flex shrink-0 gap-4 sm:gap-6 pr-4 sm:pr-6">
              {CLIENT_TESTIMONIALS.map((item, idx) => renderCard(item, idx, false))}
            </div>
            <div aria-hidden="true" className="flex shrink-0 gap-4 sm:gap-6 pr-4 sm:pr-6">
              {CLIENT_TESTIMONIALS.map((item, idx) => renderCard(item, idx, true))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
