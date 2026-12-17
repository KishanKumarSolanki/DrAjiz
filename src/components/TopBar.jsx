export default function TopBar() {
  return (
    <div className="bg-gradient-to-r from-[#093A3A] via-[#0E5E5E] to-[#0B4B4B] border-b border-brand-gold/30 text-white text-[11px] sm:text-sm py-2.5 px-4 shadow-xs">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 font-medium tracking-wide text-center">
        <svg
          className="w-4 h-4 text-amber-300 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
        <span>100% Private 1:1 Online Consultation &middot; No Clinic Visit Needed</span>
      </div>
    </div>
  );
}
