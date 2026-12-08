import { SectionEyebrow } from './Icons';

const CLIENT_TESTIMONIALS = [
  {
    id: 'testimonial-1',
    tag: 'Client Testimonial #1',
    badge: 'Verified Client',
    title: 'Client Testimonial Video #1',
    quote:
      'Add client testimonial quote & video here — e.g., how the 30-minute consultation helped overcome ED and performance anxiety.',
    clientMeta: 'Client details & duration will go here',
    duration: '02:30',
    gradient: 'from-slate-800 to-brand-teal',
    badgeColor: 'text-brand-teal',
    delayClass: '',
  },
  {
    id: 'testimonial-2',
    tag: 'Client Testimonial #2',
    badge: 'Verified Client',
    title: 'Client Testimonial Video #2',
    quote:
      'Add client testimonial quote & video here — e.g., lasting longer without sprays or pills after root-cause guidance.',
    clientMeta: 'Client details & duration will go here',
    duration: '03:05',
    gradient: 'from-[#0F2F2F] to-[#1A6B6B]',
    badgeColor: 'text-brand-teal',
    delayClass: 'd1',
  },
  {
    id: 'testimonial-3',
    tag: 'Client Testimonial #3',
    badge: 'Verified Client',
    title: 'Client Testimonial Video #3',
    quote:
      'Add client testimonial quote & video here — e.g., rebuilding confidence and intimacy with his partner.',
    clientMeta: 'Client details & duration will go here',
    duration: '02:15',
    gradient: 'from-brand-tealDark to-slate-800',
    badgeColor: 'text-brand-gold',
    delayClass: 'd2',
  },
];

export default function ClientTestimonialsSection({ onOpenVideo }) {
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {CLIENT_TESTIMONIALS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenVideo(item.tag, item.title)}
              className={`reveal ${item.delayClass} text-left group bg-brand-bg rounded-2xl overflow-hidden border border-slate-200/80 shadow-card cursor-pointer active:scale-[0.99] transition-all md:hover:-translate-y-1 flex flex-col`}
            >
              <div
                className={`relative aspect-video w-full bg-gradient-to-br ${item.gradient} flex items-center justify-center`}
              >
                <div className="w-12 h-12 rounded-full bg-white/95 text-brand-teal flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <span className="absolute top-3 left-3 text-[10px] font-semibold bg-black/45 backdrop-blur text-white px-2.5 py-1 rounded-full border border-white/15">
                  Client Story
                </span>
                <span className="absolute bottom-3 right-3 text-[11px] font-semibold bg-black/50 text-white px-2 py-0.5 rounded-md">
                  {item.duration}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold uppercase tracking-wider ${item.badgeColor}`}
                  >
                    {item.badge}
                  </span>
                  <h3 className="font-display font-bold text-brand-ink text-base sm:text-lg mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-body mt-2 leading-relaxed">{item.quote}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/70 text-xs font-medium text-slate-500">
                  {item.clientMeta}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
