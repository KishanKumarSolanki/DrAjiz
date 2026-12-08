export default function VideoModal({ open, tag, title, onClose }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 transition-opacity duration-250 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        className={`bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden transition-transform duration-300 ease-out ${
          open ? 'translate-y-0 scale-100' : 'translate-y-6 sm:scale-[0.98]'
        }`}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-200">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-brand-teal">
              {tag || 'Client Testimonial'}
            </div>
            <h3
              id="video-modal-title"
              className="font-display font-bold text-brand-ink text-base sm:text-lg"
            >
              {title || 'Client Story'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 hover:text-brand-ink flex items-center justify-center cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>
        <div className="p-5 sm:p-6 bg-brand-bg">
          <div className="aspect-video rounded-2xl bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
            <p className="font-display font-bold text-base sm:text-lg">
              Client testimonial video goes here
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-md">
              Replace this block with your client testimonial &lt;video&gt; or YouTube/Vimeo
              &lt;iframe&gt;.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
