import { useEffect, useRef } from 'react';
import { CLIENT_TESTIMONIALS } from '../data/testimonials';
import { SectionEyebrow } from './Icons';

export default function ClientTestimonialsSection({ onOpenVideo }) {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let rafId = 0;
    let lastTime = performance.now();
    let floatScroll = track.scrollLeft;

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const isScrollable = track.scrollWidth > track.clientWidth + 4;
      if (isScrollable && !pausedRef.current) {
        const halfWidth = track.scrollWidth / 2;
        floatScroll += 28 * dt; // Gentle ~28px/s auto-scroll

        if (halfWidth > 0 && floatScroll >= halfWidth) {
          floatScroll -= halfWidth;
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

  const scheduleResume = (delayMs = 1500) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, delayMs);
  };

  const renderCard = (item, idx, extraClassName = '') => (
    <button
      key={`${item.id}-${extraClassName ? 'dup' : 'orig'}`}
      type="button"
      onClick={() => onOpenVideo(idx)}
      className={`shrink-0 w-[78%] sm:w-[58%] md:w-auto text-left group bg-brand-bg rounded-3xl overflow-hidden border border-slate-200/80 shadow-card cursor-pointer active:scale-[0.99] transition-all md:hover:-translate-y-1 flex flex-col ${extraClassName}`}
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
    <section className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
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

        {/* Continuous slow auto-scroll track on mobile, 3-col grid on md+ */}
        <div className="reveal">
          <div
            ref={trackRef}
            onMouseEnter={pauseAutoScroll}
            onMouseLeave={() => scheduleResume(250)}
            onTouchStart={pauseAutoScroll}
            onTouchEnd={() => scheduleResume(1500)}
            className="no-scrollbar flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
          >
            {CLIENT_TESTIMONIALS.map((item, idx) => renderCard(item, idx))}
            {CLIENT_TESTIMONIALS.map((item, idx) => renderCard(item, idx, 'md:hidden'))}
          </div>
        </div>
      </div>
    </section>
  );
}
