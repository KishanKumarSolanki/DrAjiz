import { useEffect, useRef, useState } from 'react';

const FORM_ENDPOINT = '';

const TARGET_CONCERNS = [
  {
    num: '01',
    title: 'Erectile Dysfunction (ED).',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    ),
  },
  {
    num: '02',
    title: 'Premature Ejaculation (PE).',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    num: '03',
    title: 'Performance Anxiety.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
      />
    ),
  },
  {
    num: '04',
    title: 'Difficulty maintaining an erection during intercourse.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
  },
  {
    num: '05',
    title: 'Fear of disappointing their partners',
    spanTwoOnMobile: true,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
      />
    ),
  },
];

const SELF_CHECK_ITEMS = [
  'Frustrated with sexual problems such as PE and ED?',
  'Challenged to enjoy sex as much as you want to?',
  'Afraid your sexual problems may damage your relationship?',
  'Guilty and ashamed because you feel unable to satisfy your wife?',
  "Avoiding intimacy because you're scared of experiencing the same problem again?",
];

const TRIED_SOLUTIONS = [
  {
    title: 'Delay sprays or numbing creams',
    subtitle: "(What's the point if I can't feel anything?)",
    delayClass: '',
  },
  {
    title: 'Capsules and tablets',
    subtitle: '(that give you 100 new diseases)',
    delayClass: 'd1',
  },
  {
    title: 'Online remedies',
    subtitle: 'Generic tricks that never fix the root cause.',
    delayClass: 'd2',
  },
];

const ROOT_CAUSE_STEPS = [
  {
    step: 'Step 1',
    title: "Find out what's going wrong",
    desc: "First, you need to find out what's going wrong. Then you can work on fixing it. And that's exactly why I created this 30-minute consultation.",
    highlight: false,
    delayClass: '',
  },
  {
    step: 'Step 2',
    title: "Understand what's affecting you",
    desc: "During this private 1:1 consultation, we'll go through your situation and understand what might be affecting your sexual health.",
    highlight: false,
    delayClass: 'd1',
  },
  {
    step: 'Step 3',
    title: 'A proper, proven path to fix it',
    desc: "And I'll give you a proper, proven path to fix it — built around your daily habits, symptoms, and underlying factors.",
    highlight: true,
    delayClass: 'd2',
  },
];

const VIDEO_INSIGHTS = [
  {
    tag: 'Video Insight #1',
    category: 'Myth Buster',
    title: 'Why Delay Sprays Make It Worse',
    desc: 'What numbing products do, and why they rarely fix the cause.',
    duration: '02:45',
    gradient: 'from-slate-800 to-brand-teal',
    categoryColor: 'text-brand-teal',
    delayClass: '',
  },
  {
    tag: 'Video Insight #2',
    category: 'Root Cause',
    title: 'Understanding Performance Anxiety',
    desc: 'How fear of losing an erection can create the very problem you want to avoid.',
    duration: '03:15',
    gradient: 'from-[#0F2F2F] to-[#1A6B6B]',
    categoryColor: 'text-brand-teal',
    delayClass: 'd1',
  },
  {
    tag: 'Video Insight #3',
    category: 'Inside The Call',
    title: 'How the 30-Min Call Works',
    desc: 'What we discuss privately and what your personalized guide includes.',
    duration: '02:10',
    gradient: 'from-brand-tealDark to-slate-800',
    categoryColor: 'text-brand-gold',
    delayClass: 'd2',
  },
];

const AFTER_CALL_OUTCOMES = [
  'Enjoy intimacy without constantly worrying about your erection.',
  'Stop wasting money on random products that may not help.',
  'Feel more confident about your intimate life.',
  'Satisfy your wife and enjoy a more fulfilling sex life together.',
  'Last longer in bed instead of ejaculating within the first few minutes.',
  'Enjoy foreplay and intercourse without worrying about your erection or ejaculation.',
  'No longer depend on intimacy delay sprays, numbing creams, or random pills.',
];

const HERO_BADGES = [
  'Fully confidential',
  'From home, on call',
  'No injections',
  'No awkward clinic visits',
];

function ArrowIcon({ className = 'w-5 h-5 shrink-0' }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}

function CheckIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function Home() {
  const [checkedIndices, setCheckedIndices] = useState([]);
  const [showStickyCta, setShowStickyCta] = useState(false);

  // Modals
  const [bookingOpen, setBookingOpen] = useState(false);
  const [videoModal, setVideoModal] = useState({ open: false, tag: '', title: '' });

  // Counters
  const [peopleHelped, setPeopleHelped] = useState(0);
  const [sinceYear, setSinceYear] = useState(2003);
  const [awardYear, setAwardYear] = useState(2013);
  const countersStartedRef = useRef(false);
  const metricsRef = useRef(null);

  // Booking form state
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    concern: '',
    slot: 'Morning',
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Scroll reveal observer
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Animated counters observer
  useEffect(() => {
    const targetEl = metricsRef.current;
    if (!targetEl) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || countersStartedRef.current) return;
          countersStartedRef.current = true;

          const startTime = performance.now();
          const duration = 1400;

          const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setPeopleHelped(Math.floor(20000 * eased));
            setSinceYear(Math.floor(2003 + (2015 - 2003) * eased));
            setAwardYear(Math.floor(2013 + (2025 - 2013) * eased));

            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(targetEl);
    return () => observer.disconnect();
  }, []);

  // Sticky mobile CTA on scroll
  useEffect(() => {
    const onScroll = () => {
      setShowStickyCta(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll & Escape key when modal open
  useEffect(() => {
    const anyOpen = bookingOpen || videoModal.open;
    document.body.style.overflow = anyOpen ? 'hidden' : '';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setBookingOpen(false);
        setVideoModal((prev) => ({ ...prev, open: false }));
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [bookingOpen, videoModal.open]);

  const toggleCheck = (index) => {
    setCheckedIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const openBookingModal = () => {
    setFormError('');
    setBookingOpen(true);
  };

  const closeBookingModal = () => {
    setBookingOpen(false);
  };

  const openVideoModal = (tag, title) => {
    setVideoModal({ open: true, tag, title });
  };

  const closeVideoModal = () => {
    setVideoModal((prev) => ({ ...prev, open: false }));
  };

  const handleInputChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = formData.name.trim();
    const numericAge = parseInt(formData.age, 10);
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName) {
      setFormError('Please enter your name or first name.');
      return;
    }
    if (Number.isNaN(numericAge) || numericAge < 24 || numericAge > 55) {
      setFormError('Age must be between 24 and 55.');
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(trimmedPhone)) {
      setFormError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!formData.concern) {
      setFormError('Please select your main concern.');
      return;
    }

    setIsSubmitting(true);

    try {
      if (FORM_ENDPOINT) {
        await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            age: numericAge,
            phone: trimmedPhone,
            concern: formData.concern,
            slot: formData.slot,
            source: 'modal',
            page: window.location.href,
            submittedAt: new Date().toISOString(),
          }),
        });
      }
      setFormSuccess(true);
    } catch {
      setFormError('Something went wrong. Please try again or message us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndCloseBooking = () => {
    setBookingOpen(false);
    setTimeout(() => {
      setFormSuccess(false);
      setFormError('');
      setFormData({ name: '', age: '', phone: '', concern: '', slot: 'Morning' });
    }, 250);
  };

  const totalChecks = SELF_CHECK_ITEMS.length;
  const checkedCount = checkedIndices.length;
  const checkProgressPct = Math.round((checkedCount / totalChecks) * 100);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-body pb-[calc(96px+var(--safe-bottom))] md:pb-0">
      {/* TOP BAR */}
      <div className="bg-gradient-to-r from-[#0B4B4B] to-brand-teal text-white text-[11px] sm:text-sm py-2.5 px-4">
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

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gradient-to-b from-brand-mint to-transparent blur-3xl opacity-90" />
            <div className="absolute top-40 -right-24 w-72 h-72 rounded-full bg-amber-200/30 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage: 'radial-gradient(#0E5E5E 1px, transparent 1px)',
                backgroundSize: '22px 22px',
              }}
            />
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-14 sm:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Side: Text + CTA */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <div className="reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-teal/20 shadow-card text-[11px] sm:text-sm font-semibold text-brand-teal mb-5">
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75 animate-ping" />
                    <span className="relative inline-flex rounded-full w-2 h-2 bg-brand-gold" />
                  </span>
                  Men aged 24–55 &middot; Private 1:1 Consultation
                </div>

                <h1 className="reveal d1 font-display font-extrabold text-brand-ink text-[28px] leading-[1.16] sm:text-4xl lg:text-[42px] xl:text-[46px] tracking-tight mb-5">
                  The 30-Minute Root-Cause Consultation That Helps Indian Men{' '}
                  <span className="text-grad">
                    Fix Erectile Dysfunction and Premature Ejaculation Forever
                  </span>{' '}
                  Without Injections Or Awkward Clinic Visits.
                </h1>

                <p className="reveal d2 text-[15px] sm:text-lg text-brand-body leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-7">
                  In this private, confidential 1:1 consultation, I&apos;ll analyze your daily
                  habits, symptoms, and possible underlying factors, then provide you with a
                  personalized guide to help improve your erections, last longer in bed, and enjoy a
                  more satisfying intimate life.
                </p>

                <ul className="reveal d2 grid grid-cols-2 sm:flex sm:flex-wrap justify-center lg:justify-start gap-2.5 max-w-xl sm:max-w-none mx-auto lg:mx-0 mb-8 text-left">
                  {HERO_BADGES.map((label) => (
                    <li
                      key={label}
                      className="flex items-center gap-2 text-[13px] sm:text-sm font-medium text-brand-ink bg-white/85 border border-slate-200/90 rounded-xl px-3.5 py-2.5 shadow-card"
                    >
                      <span className="w-5 h-5 rounded-full bg-brand-mint text-brand-teal flex items-center justify-center shrink-0">
                        <CheckIcon className="w-3 h-3" />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>

                <div className="reveal d3 flex flex-col items-center lg:items-start">
                  <button
                    type="button"
                    onClick={openBookingModal}
                    className="btn btn-primary w-full sm:w-auto font-display font-bold text-base sm:text-lg px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-3"
                  >
                    <span>Yes, I Want to Improve My Sexual Performance</span>
                    <ArrowIcon />
                  </button>
                  <p className="mt-3 text-xs sm:text-sm text-slate-500 font-medium">
                    Takes less than a minute to request &middot; Reply on WhatsApp
                  </p>
                </div>
              </div>

              {/* Right Side: Premium Image Card */}
              <div className="lg:col-span-5 reveal d2">
                <div className="relative max-w-md mx-auto lg:max-w-none">
                  <div className="absolute -inset-3 bg-gradient-to-br from-brand-teal/20 via-transparent to-amber-300/25 rounded-[32px] blur-xl" />
                  <div className="relative glass rounded-[28px] p-3 shadow-soft border border-white">
                    <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#F0F7F6] via-white to-[#FDF6E9] border-2 border-dashed border-brand-teal/25 flex flex-col items-center justify-center p-6 text-center">
                      <div
                        className="absolute inset-0 opacity-[0.06]"
                        style={{
                          backgroundImage: 'radial-gradient(#0E5E5E 1px, transparent 1px)',
                          backgroundSize: '20px 20px',
                        }}
                      />

                      {/* Top floating credential pill */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full border border-brand-teal/15 shadow-card text-[11px] font-semibold text-brand-ink">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          1:1 Private Call
                        </span>
                        <span className="bg-brand-goldLight/95 backdrop-blur px-3 py-1.5 rounded-full border border-amber-200/80 shadow-card text-[11px] font-bold text-brand-gold">
                          PhD Clinical Sexology
                        </span>
                      </div>

                      {/* Center portrait image placeholder */}
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="w-24 h-24 rounded-3xl bg-brand-teal/10 text-brand-teal border border-brand-teal/20 flex items-center justify-center mb-4 shadow-sm">
                          <svg
                            className="w-12 h-12"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                            />
                          </svg>
                        </div>
                        <p className="font-display font-bold text-brand-ink text-base sm:text-lg">
                          Add Dr. Aijaz&apos;s Hero Photo
                        </p>
                        <p className="text-xs sm:text-sm text-brand-body mt-1 max-w-[220px]">
                          Replace this card with your portrait or consultation image
                        </p>
                      </div>

                      {/* Bottom glass identity card */}
                      <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 shadow-card text-left flex items-center justify-between gap-3">
                        <div>
                          <div className="font-display font-extrabold text-brand-ink text-sm sm:text-base">
                            Dr. Aijaz
                          </div>
                          <div className="text-xs font-medium text-brand-teal">
                            Helping Men Since 2015 &middot; 20,000+ Guided
                          </div>
                        </div>
                        <div className="shrink-0 px-2.5 py-1.5 rounded-xl bg-brand-mint text-brand-teal font-display font-bold text-xs">
                          30 Min
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div
              id="trust-metrics"
              ref={metricsRef}
              className="reveal d3 mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
            >
              <div className="glass rounded-2xl p-4 sm:p-5 border border-white shadow-card">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-brand-teal">
                  {peopleHelped.toLocaleString('en-IN')}+
                </div>
                <div className="text-[11px] sm:text-sm font-medium text-brand-body mt-1">
                  People helped
                </div>
              </div>
              <div className="glass rounded-2xl p-4 sm:p-5 border border-white shadow-card">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-brand-teal">
                  Since {sinceYear}
                </div>
                <div className="text-[11px] sm:text-sm font-medium text-brand-body mt-1">
                  Clinical experience
                </div>
              </div>
              <div className="glass rounded-2xl p-4 sm:p-5 border border-white shadow-card">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-brand-ink">
                  PhD
                </div>
                <div className="text-[11px] sm:text-sm font-medium text-brand-body mt-1">
                  Clinical Sexology
                </div>
              </div>
              <div className="rounded-2xl p-4 sm:p-5 border border-amber-200/80 shadow-card bg-gradient-to-br from-white to-brand-goldLight">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-brand-gold">
                  {awardYear}
                </div>
                <div className="text-[11px] sm:text-sm font-medium text-brand-body mt-1">
                  Pride of Karnataka Award
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHO IT IS FOR */}
        <section id="who-is-it-for" className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 reveal">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-teal">
                Focused Support
              </span>
              <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-3 leading-tight">
                Men aged 24–55 who struggle with sexual performance during intimacy with their
                partners.
              </h2>
              <p className="text-brand-body mt-3 text-[15px] sm:text-base font-medium">
                We&apos;re primarily targeting men experiencing:
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5">
              {TARGET_CONCERNS.map((item, idx) => (
                <div
                  key={item.num}
                  className={`reveal ${idx === 1 ? 'd1' : idx === 2 ? 'd2' : idx >= 3 ? 'd3' : ''} ${
                    item.spanTwoOnMobile ? 'col-span-2 lg:col-span-1' : ''
                  } bg-brand-bg rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-card hover:border-brand-teal/35 hover:-translate-y-0.5 transition-all duration-300`}
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-mint text-brand-teal flex items-center justify-center mb-3">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <div className="text-[11px] font-bold text-brand-gold">{item.num}</div>
                  <h3 className="font-display font-bold text-brand-ink text-sm sm:text-base leading-snug mt-0.5">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SELF-CHECK */}
        <section className="py-16 sm:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-10 reveal">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                Private Self-Check
              </span>
              <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-3">
                Are you feeling…
              </h2>
              <p className="text-sm sm:text-base text-brand-body mt-2">
                Tap what applies to you. Nothing is saved or shared.
              </p>
            </div>

            <div className="space-y-3 reveal">
              {SELF_CHECK_ITEMS.map((question, idx) => {
                const isChecked = checkedIndices.includes(idx);
                return (
                  <button
                    key={question}
                    type="button"
                    onClick={() => toggleCheck(idx)}
                    aria-pressed={isChecked}
                    className={`check-card w-full text-left bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-card ${
                      isChecked ? 'checked' : ''
                    }`}
                  >
                    <span className="check-box w-6 h-6 rounded-lg border-2 border-slate-300 flex items-center justify-center shrink-0">
                      <CheckIcon className="w-4 h-4" />
                    </span>
                    <span className="check-text font-medium text-brand-ink text-[15px] sm:text-lg">
                      {question}
                    </span>
                    <svg
                      className="check-arrow w-5 h-5 hidden sm:block"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                );
              })}
            </div>

            {/* Result card with progress + CTA */}
            <div className="reveal mt-7 relative overflow-hidden rounded-3xl border border-brand-teal/20 bg-gradient-to-br from-brand-mint via-white to-brand-goldLight/60 p-5 sm:p-7 shadow-card">
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-brand-teal/10 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-amber-200/40 blur-3xl pointer-events-none" />

              <div className="relative">
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-teal mb-2">
                  <span>Your self-check</span>
                  <span>
                    {checkedCount} of {totalChecks} selected
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/80 border border-brand-teal/10 overflow-hidden mb-4">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-teal to-brand-gold transition-all duration-500 ease-out"
                    style={{ width: `${checkProgressPct}%` }}
                  />
                </div>

                <p className="font-display font-bold text-brand-ink text-base sm:text-xl text-center leading-snug">
                  {checkedCount > 0
                    ? `You selected ${checkedCount} of ${totalChecks}. If you say “Yes” to any of these, then keep reading…`
                    : 'If you say “Yes” to any of these, then keep reading…'}
                </p>
                <p className="text-center text-xs sm:text-sm text-brand-body mt-1.5">
                  A private 30-minute consultation can help you find out what&apos;s actually
                  going wrong.
                </p>

                <div className="mt-5 sm:mt-6 flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={openBookingModal}
                    className="btn btn-primary w-full sm:w-auto sm:min-w-[340px] font-display font-bold text-base sm:text-lg px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-3"
                  >
                    <span>Yes, I Want to Improve My Sexual Performance</span>
                    <ArrowIcon />
                  </button>
                  <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-500 font-medium">
                    <svg
                      className="w-3.5 h-3.5 text-brand-teal"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    Confidential &middot; No spam &middot; Reply on WhatsApp
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10 reveal">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-rose-600">
                Why Quick Fixes Fail
              </span>
              <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-3 leading-tight">
                You&apos;ve Tried Everything But Nothing Works
              </h2>
              <p className="text-brand-body text-[15px] sm:text-lg mt-4 leading-relaxed">
                You go on Google and YouTube looking for solutions. You watch videos, read
                articles, and try every trick you come across. You have probably tried these:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10">
              {TRIED_SOLUTIONS.map((item) => (
                <div
                  key={item.title}
                  className={`reveal ${item.delayClass} bg-rose-50/70 border border-rose-200/80 rounded-2xl p-5 sm:p-6 shadow-card flex md:block items-start gap-4`}
                >
                  <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold shrink-0 md:mb-4">
                    ✕
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-brand-ink text-base sm:text-lg mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-rose-900/80">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal max-w-3xl mx-auto rounded-3xl bg-brand-bg border border-slate-200/80 p-6 sm:p-8 text-center shadow-card">
              <p className="font-display font-bold text-brand-ink text-base sm:text-lg">
                But nothing worked.
              </p>
              <p className="text-[15px] sm:text-lg text-brand-body leading-relaxed mt-2">
                And every time something doesn&apos;t work, you get even more frustrated.
              </p>
              <div className="mt-4 text-sm sm:text-base text-brand-body space-y-1">
                <p>You start thinking:</p>
                <p className="font-semibold text-brand-ink italic">
                  &ldquo;Maybe one day, it will be fixed.&rdquo;
                </p>
                <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Or</p>
                <p className="font-semibold text-brand-ink italic">
                  &ldquo;Maybe the problem is with my wife.&rdquo;
                </p>
              </div>
              <div className="mt-6 inline-block bg-brand-ink text-white font-display font-bold text-[15px] sm:text-xl px-6 sm:px-7 py-4 rounded-2xl shadow-soft">
                But these are not true. You&apos;re just fooling yourself.
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center mb-12 reveal">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-teal">
                The Root-Cause Approach
              </span>
              <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-3 leading-tight">
                The longer you ignore it, the longer you&apos;ll keep struggling without knowing
                what&apos;s actually wrong
              </h2>
              <p className="text-brand-body text-[15px] sm:text-lg mt-4 leading-relaxed">
                ED and PE can happen for different reasons. It could be related to your lifestyle,
                stress, anxiety, certain health conditions, or other factors. And taking random
                supplements or trying another trick from YouTube will never solve the actual
                problem. Because you don&apos;t even know what&apos;s causing it.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12">
              {ROOT_CAUSE_STEPS.map((item) => (
                <div
                  key={item.step}
                  className={`reveal ${item.delayClass} relative rounded-3xl p-6 sm:p-7 shadow-card ${
                    item.highlight
                      ? 'bg-gradient-to-br from-white to-brand-goldLight/60 border border-amber-200/70'
                      : 'bg-white border border-slate-200/80'
                  }`}
                >
                  <div
                    className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-white text-xs font-bold font-display shadow-sm ${
                      item.highlight ? 'bg-brand-gold' : 'bg-brand-teal'
                    }`}
                  >
                    {item.step}
                  </div>
                  <h3 className="font-display font-bold text-xl text-brand-ink mt-3 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-brand-body text-sm sm:text-base leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center reveal">
              <button
                type="button"
                onClick={openBookingModal}
                className="btn btn-primary w-full sm:w-auto font-display font-bold text-base sm:text-lg px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-3"
              >
                <span>Find Out What&apos;s Causing My Problem</span>
                <ArrowIcon />
              </button>
            </div>
          </div>
        </section>

        {/* VIDEO LIBRARY */}
        <section className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10 reveal">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-teal">
                Video Library
              </span>
              <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-3">
                Short, straight-to-the-point insights
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {VIDEO_INSIGHTS.map((video) => (
                <button
                  key={video.tag}
                  type="button"
                  onClick={() => openVideoModal(video.tag, video.title)}
                  className={`reveal ${video.delayClass} text-left group bg-brand-bg rounded-2xl overflow-hidden border border-slate-200/80 shadow-card cursor-pointer active:scale-[0.99] transition-all md:hover:-translate-y-1`}
                >
                  <div
                    className={`relative aspect-video bg-gradient-to-br ${video.gradient} flex items-center justify-center`}
                  >
                    <div className="w-12 h-12 rounded-full bg-white/95 text-brand-teal flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="absolute bottom-3 right-3 text-[11px] font-semibold bg-black/50 text-white px-2 py-0.5 rounded-md">
                      {video.duration}
                    </span>
                  </div>
                  <div className="p-5">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${video.categoryColor}`}
                    >
                      {video.category}
                    </span>
                    <h3 className="font-display font-bold text-brand-ink text-base sm:text-lg mt-1">
                      {video.title}
                    </h3>
                    <p className="text-sm text-brand-body mt-1.5">{video.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* OUTCOMES */}
        <section id="results" className="py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="reveal relative overflow-hidden bg-brand-mint border border-brand-teal/20 rounded-[28px] p-6 sm:p-12 shadow-soft">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-brand-teal/10 blur-3xl pointer-events-none" />
              <div className="relative text-center max-w-2xl mx-auto mb-8 sm:mb-10">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-teal">
                  What You Can Gain
                </span>
                <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink mt-3 leading-tight">
                  After the 30 minutes Call, your life could look like this:
                </h2>
              </div>

              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-10">
                {AFTER_CALL_OUTCOMES.map((outcome, index) => (
                  <div
                    key={outcome}
                    className={`bg-white rounded-2xl p-4 sm:p-5 border border-brand-teal/10 flex items-start gap-3.5 shadow-card ${
                      index === AFTER_CALL_OUTCOMES.length - 1 ? 'md:col-span-2' : ''
                    }`}
                  >
                    <span className="w-6 h-6 rounded-full bg-brand-teal text-white flex items-center justify-center shrink-0 mt-0.5">
                      <CheckIcon />
                    </span>
                    <p className="text-brand-ink font-medium text-[15px]">{outcome}</p>
                  </div>
                ))}
              </div>

              <div className="relative text-center">
                <button
                  type="button"
                  onClick={openBookingModal}
                  className="btn btn-primary w-full sm:w-auto font-display font-bold text-base sm:text-lg px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-3"
                >
                  <span>Take Back Control of My Sex Life</span>
                  <ArrowIcon />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about-doctor" className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 reveal text-center lg:text-left">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-brand-goldLight text-brand-gold text-[11px] font-bold uppercase tracking-wider mb-4">
                  Meet Your Specialist
                </span>
                <h2 className="font-display font-extrabold text-[26px] sm:text-4xl text-brand-ink leading-tight mb-5">
                  Ohhhh, I Forgot to Tell You About Myself
                </h2>
                <div className="space-y-4 text-brand-body text-[15px] sm:text-lg leading-relaxed">
                  <p>
                    I&apos;m <strong className="text-brand-ink">Dr. Aijaz</strong>, and since{' '}
                    <strong className="text-brand-ink">2015</strong>, I&apos;ve been helping people
                    deal with their sexual health problems and improve their intimate lives.
                  </p>
                  <p>
                    Over the years, I&apos;ve helped more than{' '}
                    <strong className="text-brand-teal">20,000 people</strong> with their
                    concerns, including erectile dysfunction, premature ejaculation, and other
                    sexual health issues.
                  </p>
                  <p>
                    My work was recognised with the{' '}
                    <strong className="text-brand-gold">Pride of Karnataka Award in 2025</strong>. I
                    also hold a <strong className="text-brand-ink">PhD in Clinical Sexology</strong>
                    .
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-2.5">
                  <span className="px-3.5 py-2 rounded-xl bg-brand-bg border border-slate-200 text-sm font-semibold text-brand-ink">
                    PhD in Clinical Sexology
                  </span>
                  <span className="px-3.5 py-2 rounded-xl bg-brand-goldLight/70 border border-amber-200 text-sm font-semibold text-brand-gold">
                    Pride of Karnataka Award 2025
                  </span>
                  <span className="px-3.5 py-2 rounded-xl bg-brand-mint border border-brand-teal/20 text-sm font-semibold text-brand-teal">
                    20,000+ People Helped
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 reveal d2">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {/* Dr. Aijaz's Pic */}
                  <div className="col-span-2 sm:col-span-1 sm:row-span-2 relative rounded-3xl overflow-hidden bg-brand-mint border-2 border-dashed border-brand-teal/30 min-h-[260px] sm:min-h-[380px] flex items-center justify-center">
                    <div className="text-center px-4 pb-14">
                      <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-3">
                        <svg
                          className="w-8 h-8"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                          />
                        </svg>
                      </div>
                      <p className="font-display font-bold text-brand-teal text-sm">
                        Add Dr. Aijaz&apos;s Pic
                      </p>
                      <p className="text-xs text-brand-body mt-1">Portrait photo slot</p>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur px-3.5 py-2.5 rounded-xl shadow-card">
                      <div className="text-[11px] font-bold text-brand-teal uppercase">
                        Photo Slot 1
                      </div>
                      <div className="text-sm font-display font-bold text-brand-ink">
                        Dr. Aijaz&apos;s Pic
                      </div>
                    </div>
                  </div>

                  {/* Images of Award */}
                  <div className="relative rounded-3xl overflow-hidden bg-brand-goldLight/60 border-2 border-dashed border-brand-gold/40 min-h-[160px] sm:min-h-[184px] flex items-center justify-center">
                    <div className="text-center px-3 pb-12">
                      <div className="w-10 h-10 mx-auto rounded-xl bg-brand-gold/15 text-brand-gold flex items-center justify-center mb-2">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
                          />
                        </svg>
                      </div>
                      <p className="font-display font-bold text-brand-gold text-xs">
                        Add Images of Award
                      </p>
                    </div>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-white/95 px-3 py-2 rounded-xl shadow-card">
                      <div className="text-[10px] font-bold text-brand-gold uppercase">
                        Photo Slot 2
                      </div>
                      <div className="text-xs font-display font-bold text-brand-ink">
                        Pride of Karnataka Award 2025
                      </div>
                    </div>
                  </div>

                  {/* Clinical Pic */}
                  <div className="relative rounded-3xl overflow-hidden bg-brand-mint/70 border-2 border-dashed border-brand-teal/30 min-h-[160px] sm:min-h-[184px] flex items-center justify-center">
                    <div className="text-center px-3 pb-12">
                      <div className="w-10 h-10 mx-auto rounded-xl bg-brand-teal/15 text-brand-teal flex items-center justify-center mb-2">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                          />
                        </svg>
                      </div>
                      <p className="font-display font-bold text-brand-teal text-xs">
                        Add Clinical Pic
                      </p>
                    </div>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-white/95 px-3 py-2 rounded-xl shadow-card">
                      <div className="text-[10px] font-bold text-brand-teal uppercase">
                        Photo Slot 3
                      </div>
                      <div className="text-xs font-display font-bold text-brand-ink">
                        Clinical Pic
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-brand-teal/10 bg-gradient-to-b from-brand-mint/70 to-white py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center gap-3 sm:justify-start">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal font-display text-sm font-extrabold text-white shadow-tealGlow">
                  DA
                </div>
                <div>
                  <p className="font-display text-base font-bold text-brand-ink">Dr. Aijaz</p>
                  <p className="mt-0.5 text-xs font-semibold tracking-wide text-brand-teal">
                    PhD in Clinical Sexology
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-brand-body">
                Private, confidential 1:1 consultations. Your personal details stay completely
                private.
              </p>
            </div>
            <div className="w-full sm:w-auto sm:min-w-[240px]">
              <p className="mb-2 text-center text-xs font-medium text-brand-body sm:text-left">
                Take the first step, privately.
              </p>
              <button
                type="button"
                onClick={openBookingModal}
                className="btn btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-display text-sm font-bold shadow-tealGlow sm:w-auto"
              >
                <span>Take Back Control of My Sex Life</span>
                <ArrowIcon className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>
          <div className="mt-7 border-t border-slate-200/80 pt-5">
            <div className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white/80 p-3.5">
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v4m0 4h.01M10.3 3.9 1.8 18.5A1.7 1.7 0 0 0 3.3 21h17.4a1.7 1.7 0 0 0 1.5-2.5L13.7 3.9a2 2 0 0 0-3.4 0Z"
                />
              </svg>
              <p className="text-xs leading-5 text-slate-600">
                This online consultation does not replace an in-person medical examination. Seek
                urgent care for chest pain, fainting, or sudden severe symptoms.
              </p>
            </div>
            <p className="mt-4 text-center text-[11px] leading-5 text-slate-500 sm:text-left">
              &copy; {new Date().getFullYear()} Dr. Aijaz. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY CTA */}
      <div
        className={`fixed bottom-0 inset-x-0 z-30 md:hidden transition-transform duration-300 ease-out ${
          showStickyCta ? 'translate-y-0' : 'translate-y-full'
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
              onClick={openBookingModal}
              className="btn btn-primary flex-1 font-display font-bold text-sm py-3.5 rounded-xl"
            >
              Book Private Call &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* BOOKING MODAL */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeBookingModal();
        }}
        className={`fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 transition-opacity duration-250 ${
          bookingOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto transition-transform duration-300 ease-out ${
            bookingOpen ? 'translate-y-0 scale-100' : 'translate-y-6 sm:scale-[0.98]'
          }`}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-6 py-4 bg-brand-mint border-b border-brand-teal/15">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-brand-teal">
                100% Confidential
              </div>
              <h3 id="booking-modal-title" className="font-display font-extrabold text-lg text-brand-ink">
                Book your 30-minute consultation
              </h3>
            </div>
            <button
              type="button"
              onClick={closeBookingModal}
              aria-label="Close"
              className="w-10 h-10 rounded-full bg-white text-slate-500 hover:text-brand-ink border border-slate-200 flex items-center justify-center cursor-pointer transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="p-5 sm:p-6">
            {!formSuccess ? (
              <form onSubmit={handleBookingSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-brand-ink mb-1.5">
                      Name (or first name) *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange('name')}
                      placeholder="e.g., Rahul"
                      className="field w-full px-4 py-3 rounded-xl border border-slate-300 text-base text-brand-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brand-ink mb-1.5">
                      Age (24–55) *
                    </label>
                    <input
                      type="number"
                      inputMode="numeric"
                      min="24"
                      max="55"
                      value={formData.age}
                      onChange={handleInputChange('age')}
                      placeholder="e.g., 32"
                      className="field w-full px-4 py-3 rounded-xl border border-slate-300 text-base text-brand-ink"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-ink mb-1.5">
                    WhatsApp number *
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-slate-300 bg-slate-100 text-slate-600 text-sm font-semibold">
                      +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={formData.phone}
                      onChange={handleInputChange('phone')}
                      placeholder="10-digit number"
                      className="field w-full px-4 py-3 rounded-r-xl border border-slate-300 text-base text-brand-ink"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-ink mb-1.5">
                    Main concern *
                  </label>
                  <select
                    value={formData.concern}
                    onChange={handleInputChange('concern')}
                    className="field w-full px-4 py-3 rounded-xl border border-slate-300 text-base text-brand-ink bg-white"
                  >
                    <option value="">Select</option>
                    <option>Erectile Dysfunction (ED)</option>
                    <option>Premature Ejaculation (PE)</option>
                    <option>Performance Anxiety</option>
                    <option>Difficulty maintaining an erection</option>
                    <option>Both ED &amp; PE</option>
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-brand-ink mb-1.5">
                    Preferred time *
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {['Morning', 'Afternoon', 'Evening'].map((slot) => (
                      <label key={slot} className="chip cursor-pointer">
                        <input
                          type="radio"
                          name="slot"
                          value={slot}
                          checked={formData.slot === slot}
                          onChange={handleInputChange('slot')}
                          className="sr-only"
                        />
                        <div className="text-center py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-brand-body transition-colors">
                          {slot}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {formError && (
                  <div className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5 font-medium">
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`btn btn-primary w-full font-display font-bold text-base py-4 rounded-xl ${
                    isSubmitting ? 'opacity-70' : ''
                  }`}
                >
                  {isSubmitting ? 'Submitting...' : 'Book My Private 30-Min Consultation'}
                </button>
                <p className="text-center text-[11px] text-slate-500">
                  🔒 Confidential &bull; No spam &bull; 1:1 consultation
                </p>
              </form>
            ) : (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-brand-mint text-brand-teal flex items-center justify-center mx-auto mb-3">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="font-display font-extrabold text-xl text-brand-ink">
                  Request received
                </h4>
                <p className="text-sm text-brand-body mt-2">
                  We&apos;ll message you privately on WhatsApp to confirm your slot.
                </p>
                <button
                  type="button"
                  onClick={resetAndCloseBooking}
                  className="mt-5 px-6 py-3 rounded-xl bg-brand-teal text-white text-sm font-semibold cursor-pointer hover:bg-brand-tealDark transition-colors"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* VIDEO MODAL */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeVideoModal();
        }}
        className={`fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 transition-opacity duration-250 ${
          videoModal.open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden transition-transform duration-300 ease-out ${
            videoModal.open ? 'translate-y-0 scale-100' : 'translate-y-6 sm:scale-[0.98]'
          }`}
        >
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-200">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-brand-teal">
                {videoModal.tag || 'Video'}
              </div>
              <h3
                id="video-modal-title"
                className="font-display font-bold text-brand-ink text-base sm:text-lg"
              >
                {videoModal.title || 'Briefing'}
              </h3>
            </div>
            <button
              type="button"
              onClick={closeVideoModal}
              aria-label="Close"
              className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 hover:text-brand-ink flex items-center justify-center cursor-pointer transition-colors"
            >
              ✕
            </button>
          </div>
          <div className="p-5 sm:p-6 bg-brand-bg">
            <div className="aspect-video rounded-2xl bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
              <p className="font-display font-bold text-base sm:text-lg">Video embed goes here</p>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-md">
                Replace this block with your &lt;video&gt; or YouTube/Vimeo &lt;iframe&gt;.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
