import { lazy, Suspense, useEffect, useState } from 'react';
import AboutDoctorSection from './AboutDoctorSection';
import ClientTestimonialsSection from './ClientTestimonialsSection';
import Footer from './Footer';
import GoogleReviewsSection from './GoogleReviewsSection';
import HeroSection from './HeroSection';
import HowItWorksSection from './HowItWorksSection';
import MobileStickyCta from './MobileStickyCta';
import OutcomesSection from './OutcomesSection';
import ProblemSection from './ProblemSection';
import SelfCheckSection from './SelfCheckSection';
import TargetConcernsSection from './TargetConcernsSection';
import TopBar from './TopBar';

const BookingModal = lazy(() => import('./BookingModal'));
const VideoModal = lazy(() => import('./VideoModal'));

export default function Home() {
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [videoModal, setVideoModal] = useState({ open: false, activeIndex: 0 });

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
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Sticky mobile CTA visibility on scroll
  useEffect(() => {
    const onScroll = () => {
      setShowStickyCta(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll & close modals on Escape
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

  const openBookingModal = () => setBookingOpen(true);
  const closeBookingModal = () => setBookingOpen(false);

  const openVideoModal = (index) => setVideoModal({ open: true, activeIndex: index });
  const selectVideoIndex = (index) => setVideoModal((prev) => ({ ...prev, activeIndex: index }));
  const closeVideoModal = () => setVideoModal((prev) => ({ ...prev, open: false }));

  return (
    <div className="min-h-screen bg-brand-bg text-brand-body pb-[calc(96px+var(--safe-bottom))] md:pb-0">
      <TopBar />

      <main>
        <HeroSection onOpenBooking={openBookingModal} />
        <ClientTestimonialsSection onOpenVideo={openVideoModal} />
        <GoogleReviewsSection />
        <TargetConcernsSection />
        <SelfCheckSection onOpenBooking={openBookingModal} />
        <ProblemSection />
        <HowItWorksSection onOpenBooking={openBookingModal} />
        <OutcomesSection onOpenBooking={openBookingModal} />
        <AboutDoctorSection />
      </main>

      <Footer onOpenBooking={openBookingModal} />

      <MobileStickyCta visible={showStickyCta} onOpenBooking={openBookingModal} />

      {bookingOpen && (
        <Suspense fallback={null}>
          <BookingModal open={bookingOpen} onClose={closeBookingModal} />
        </Suspense>
      )}

      {videoModal.open && (
        <Suspense fallback={null}>
          <VideoModal
            open={videoModal.open}
            activeIndex={videoModal.activeIndex}
            onSelectIndex={selectVideoIndex}
            onClose={closeVideoModal}
          />
        </Suspense>
      )}
    </div>
  );
}
