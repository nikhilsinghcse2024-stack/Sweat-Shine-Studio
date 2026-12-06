import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { TimetableModal } from './components/TimetableModal';
import { BookingModal } from './components/BookingModal';
import { HeroSection } from './sections/HeroSection';
import { PracticeSection } from './sections/PracticeSection';
import { ClassesSection } from './sections/ClassesSection';
import { PracticeFinderSection } from './sections/PracticeFinderSection';
import { CalmBreathingSection } from './sections/CalmBreathingSection';
import { InstructorSection } from './sections/InstructorSection';
import { MembershipSection } from './sections/MembershipSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { GallerySection } from './sections/GallerySection';
import { FaqSection } from './sections/FaqSection';
import { BookingSection } from './sections/BookingSection';
import { LocationSection } from './sections/LocationSection';
import { trackEvent } from './lib/analytics';
import type { BookingPrefill } from './types/site';

export default function App() {
  const [timetableOpen, setTimetableOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(undefined);

  const openBookingModal = useCallback((prefill?: BookingPrefill) => {
    setBookingPrefill(prefill);
    setBookingModalOpen(true);
    trackEvent('booking_modal_opened', {
      context: prefill?.contextLabel ?? 'general',
    });
  }, []);

  const closeBookingModal = useCallback(() => {
    setBookingModalOpen(false);
  }, []);

  const openTimetable = useCallback(() => {
    setTimetableOpen(true);
  }, []);

  const closeTimetable = useCallback(() => {
    setTimetableOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#1E2A22]">
        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#3A5A40] focus:text-[#F7F3EC] focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <AnnouncementBar onBookTrial={openBookingModal} />
        <Navbar onBookTrial={openBookingModal} />

        <main id="main-content" className="flex-1">
          <HeroSection onBookTrial={openBookingModal} />
          <PracticeSection />
          <ClassesSection
            onBookClass={openBookingModal}
            onOpenTimetable={openTimetable}
          />
          <PracticeFinderSection onUnlockPlan={openBookingModal} />
          <CalmBreathingSection />
          <InstructorSection onBookWithInstructor={openBookingModal} />
          <MembershipSection onSelectPlan={openBookingModal} />
          <TestimonialsSection />
          <GallerySection />
          <FaqSection />
          <BookingSection />
          <LocationSection />
        </main>

        <Footer />
        <FloatingActions onBookTrial={openBookingModal} />

        <TimetableModal
          isOpen={timetableOpen}
          onClose={closeTimetable}
          onReserveSlot={openBookingModal}
        />

        <BookingModal
          isOpen={bookingModalOpen}
          prefill={bookingPrefill}
          onClose={closeBookingModal}
        />
      </div>
    </MotionConfig>
  );
}
