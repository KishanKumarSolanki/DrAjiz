import { useRef, useState } from 'react';
import { CLIENT_TESTIMONIALS } from '../data/testimonials';
import { SectionEyebrow } from './Icons';

export default function ClientTestimonialsSection({ onOpenVideo }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = (index) => {
    const clamped = Math.max(0, Math.min(index, CLIENT_TESTIMONIALS.length - 1));
    setActiveIndex(clamped);

    const track = trackRef.current;
    if (!track) return;
    const child = track.children[clamped];
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    Array.from(track.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(trackCenter - childCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  };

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

        {/* Carousel Track (swipeable on mobile, 3-col grid on md+) */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="no-scrollbar flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
        >
          {CLIENT_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenVideo(idx)}
              className="reveal shrink-0 w-[82%] sm:w-[62%] md:w-auto snap-center text-left group bg-brand-bg rounded-3xl overflow-hidden border border-slate-200/80 shadow-card cursor-pointer active:scale-[0.99] transition-all md:hover:-translate-y-1 flex flex-col"
            >
              {/* Portrait-friendly full-bleed video frame (no side black bars) */}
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
          ))}
        </div>

        {/* Mobile Carousel Controls: Prev / Dots / Next */}
        <div className="mt-5 flex md:hidden items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous client testimonial"
            className="w-10 h-10 rounded-full bg-brand-bg border border-slate-200 text-brand-ink flex items-center justify-center shadow-card disabled:opacity-35 cursor-pointer transition-opacity"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {CLIENT_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx ? 'w-7 bg-brand-teal' : 'w-2.5 bg-slate-300'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            disabled={activeIndex === CLIENT_TESTIMONIALS.length - 1}
            aria-label="Next client testimonial"
            className="w-10 h-10 rounded-full bg-brand-bg border border-slate-200 text-brand-ink flex items-center justify-center shadow-card disabled:opacity-35 cursor-pointer transition-opacity"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
