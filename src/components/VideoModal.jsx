import { CLIENT_TESTIMONIALS } from '../data/testimonials';

export default function VideoModal({ open, activeIndex, onSelectIndex, onClose }) {
  const currentItem =
    typeof activeIndex === 'number' && CLIENT_TESTIMONIALS[activeIndex]
      ? CLIENT_TESTIMONIALS[activeIndex]
      : null;

  const hasPrev = typeof activeIndex === 'number' && activeIndex > 0;
  const hasNext =
    typeof activeIndex === 'number' && activeIndex < CLIENT_TESTIMONIALS.length - 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 transition-opacity duration-250 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        className={`relative bg-slate-950 w-full h-[92dvh] sm:h-auto sm:max-h-[92vh] sm:max-w-md rounded-3xl shadow-2xl border border-white/10 overflow-hidden flex flex-col transition-transform duration-300 ease-out ${
          open ? 'translate-y-0 scale-100' : 'translate-y-6 sm:scale-[0.98]'
        }`}
      >
        {/* Top Overlay Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-slate-900/95 border-b border-white/10 shrink-0">
          <div className="min-w-0 pr-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
              {currentItem?.tag || 'Client Testimonial'}
            </div>
            <h3
              id="video-modal-title"
              className="font-display font-bold text-white text-sm sm:text-base truncate"
            >
              {currentItem?.title || 'Client Story'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Full-Size Video Viewport */}
        <div className="relative flex-1 min-h-0 bg-black flex items-center justify-center sm:aspect-[9/16]">
          {open && currentItem ? (
            <video
              key={currentItem.videoSrc}
              src={currentItem.videoSrc}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <p className="text-sm text-slate-300">Loading video...</p>
          )}
        </div>

        {/* Carousel Switcher inside Popup */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900/95 border-t border-white/10 shrink-0">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => hasPrev && onSelectIndex(activeIndex - 1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-white text-xs font-semibold disabled:opacity-35 cursor-pointer hover:bg-white/20 transition-colors"
          >
            &larr; Prev
          </button>

          <div className="flex items-center gap-1.5">
            {CLIENT_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={`Switch to testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx ? 'w-6 bg-teal-400' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={!hasNext}
            onClick={() => hasNext && onSelectIndex(activeIndex + 1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-white text-xs font-semibold disabled:opacity-35 cursor-pointer hover:bg-white/20 transition-colors"
          >
            Next &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
