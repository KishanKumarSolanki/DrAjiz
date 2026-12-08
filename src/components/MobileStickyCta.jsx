export default function MobileStickyCta({ visible, onOpenBooking }) {
  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-30 md:hidden transition-transform duration-300 ease-out ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="glass border-t border-slate-200/80 px-4 pt-3 pb-[calc(12px+var(--safe-bottom))] shadow-[0_-10px_30px_-10px_rgba(15,23,42,0.18)]">
        <div className="flex items-center gap-3">
          <div className="hidden min-[380px]:block leading-tight">
            <div className="text-[11px] text-slate-500 font-medium">100% Private</div>
            <div className="text-sm font-display font-bold text-brand-ink">30-min 1:1 call</div>
          </div>
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn btn-primary flex-1 font-display font-bold text-sm py-3.5 rounded-xl"
          >
            Book Private Call &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
