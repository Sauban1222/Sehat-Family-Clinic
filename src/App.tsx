import { useCallback, useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import BookingAndContactSection from './components/BookingAndContactSection';
import CareTeamSection from './components/CareTeamSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ServicesSection from './components/ServicesSection';
import {
  SERVICES,
  type ClinicService,
  type DepartmentId,
} from './data/clinicData';

const SECTION_IDS = ['home', 'services', 'about', 'team', 'contact'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedDepartment, setSelectedDepartment] =
    useState<DepartmentId>('general');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES[0].id
  );
  const [bookingFocusKey, setBookingFocusKey] = useState<number>(0);

  useEffect(() => {
    if (typeof IntersectionObserver !== 'function') return;

    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToBooking = useCallback(() => {
    setBookingFocusKey((k) => k + 1);
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleDepartmentChange = useCallback((dept: DepartmentId) => {
    setSelectedDepartment(dept);
    const firstInDept = SERVICES.find((s) => s.category === dept);
    if (firstInDept) {
      setSelectedServiceId(firstInDept.id);
    }
  }, []);

  const handleSelectServiceForBooking = useCallback(
    (service: ClinicService) => {
      setSelectedDepartment(service.category);
      setSelectedServiceId(service.id);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleAskDepartment = useCallback(
    (deptId: DepartmentId) => {
      handleDepartmentChange(deptId);
      scrollToBooking();
    },
    [handleDepartmentChange, scrollToBooking]
  );

  return (
    <div className="min-h-screen bg-white text-[#0B1A33]">
      <a
        href="#main-content"
        className="fixed left-4 top-[-100%] z-50 inline-flex min-h-[48px] items-center rounded-lg bg-[#155EEF] px-5 py-2.5 text-sm font-semibold text-white shadow-lg focus:top-4"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onBookClick={scrollToBooking} />

      <main id="main-content">
        <HeroSection onBookClick={scrollToBooking} />

        <ServicesSection
          onSelectServiceForBooking={handleSelectServiceForBooking}
        />

        <AboutSection />

        <CareTeamSection onAskDepartment={handleAskDepartment} />

        <BookingAndContactSection
          selectedDepartment={selectedDepartment}
          selectedServiceId={selectedServiceId}
          onDepartmentChange={handleDepartmentChange}
          onServiceChange={setSelectedServiceId}
          bookingFocusKey={bookingFocusKey}
        />

        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
