import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinicData';

interface NavbarProps {
  activeSection: string;
  onBookClick: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'team', label: 'Care Team' },
  { id: 'contact', label: 'Contact' },
];

export function BrandMark({
  light = false,
  size = 38,
}: {
  light?: boolean;
  size?: number;
}) {
  const gradId = light ? 'sehatBgLight' : 'sehatBgDark';
  const leafId = light ? 'sehatLeafLight' : 'sehatLeafDark';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-full w-full shrink-0 drop-shadow-[0_4px_10px_rgba(21,94,239,0.22)]"
    >
      <defs>
        {light ? (
          <>
            <linearGradient id={gradId} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E6F0FF" />
            </linearGradient>
            <linearGradient id={leafId} x1="40" y1="11" x2="53" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#63A0FF" />
              <stop offset="100%" stopColor="#155EEF" />
            </linearGradient>
          </>
        ) : (
          <>
            <linearGradient id={gradId} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2B7BFF" />
              <stop offset="100%" stopColor="#0E47C9" />
            </linearGradient>
            <linearGradient id={leafId} x1="34" y1="12" x2="52" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DCEBFF" />
              <stop offset="100%" stopColor="#9BC5FF" />
            </linearGradient>
          </>
        )}
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${gradId})`} />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke={light ? '#155EEF' : '#FFFFFF'}
        strokeOpacity={light ? 0.14 : 0.22}
        strokeWidth="1.5"
      />

      <path
        d="M25.5 16.5C25.5 13.7386 27.7386 11.5 30.5 11.5H33.5C36.2614 11.5 38.5 13.7386 38.5 16.5V47.5C38.5 50.2614 36.2614 52.5 33.5 52.5H30.5C27.7386 52.5 25.5 50.2614 25.5 47.5V16.5Z"
        fill={light ? '#155EEF' : '#FFFFFF'}
      />
      <path
        d="M16.5 25.5H27.5V38.5H16.5C13.7386 38.5 11.5 36.2614 11.5 33.5V30.5C11.5 27.7386 13.7386 25.5 16.5 25.5Z"
        fill={light ? '#155EEF' : '#FFFFFF'}
      />
      <path
        d="M36.5 25.5H47.5C50.2614 25.5 52.5 27.7386 52.5 30.5V33.5C52.5 36.2614 50.2614 38.5 47.5 38.5H36.5V25.5Z"
        fill={light ? '#155EEF' : '#FFFFFF'}
      />
      <path
        d="M40.5 23.5C40.5 16.8726 45.8726 11.5 52.5 11.5C52.5 18.1274 47.1274 23.5 40.5 23.5Z"
        fill={`url(#${leafId})`}
      />
      <path
        d="M32 37.2C32 37.2 26.8 33.9 26.8 30.2C26.8 28.4 28.2 27.1 29.8 27.1C30.8 27.1 31.6 27.7 32 28.5C32.4 27.7 33.2 27.1 34.2 27.1C35.8 27.1 37.2 28.4 37.2 30.2C37.2 33.9 32 37.2 32 37.2Z"
        fill={light ? '#FFFFFF' : '#155EEF'}
      />
    </svg>
  );
}

export default function Navbar({ activeSection, onBookClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5ECF6] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] w-full max-w-[1260px] items-center justify-between gap-3 px-4 sm:h-[78px] sm:gap-6 sm:px-8 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          className="inline-flex min-h-[48px] min-w-0 shrink items-center gap-2.5 whitespace-nowrap text-[#0B1A33] no-underline sm:gap-3"
          aria-label={`${CLINIC_CONFIG.name} — Home`}
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center sm:h-[38px] sm:w-[38px]">
            <BrandMark size={38} />
          </span>
          <span className="truncate font-[family-name:var(--font-display)] text-[1.05rem] tracking-[-0.03em] sm:text-[1.24rem]">
            <span className="font-bold text-[#155EEF]">Sehat</span>{' '}
            <span className="font-semibold text-[#0B1A33]">Family Clinic</span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative inline-flex min-h-[48px] shrink-0 items-center whitespace-nowrap px-1 text-[1rem] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[#155EEF]'
                    : 'text-[#3B4E6B] hover:text-[#0B1A33]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-1 bottom-2 h-[2px] rounded-full bg-[#155EEF] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single clear primary action + 48px mobile toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden min-h-[48px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-[#155EEF] px-5 py-2.5 text-[1rem] font-semibold text-white transition-colors duration-150 hover:bg-[#0F4CD1] active:translate-y-px lg:inline-flex"
          >
            Book on WhatsApp
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border border-[#C7D7EE] bg-white text-[#0B1A33] transition-colors hover:bg-[#F4F8FF] lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 top-[68px] z-30 bg-[#0B1A33]/30 backdrop-blur-[1px] sm:top-[78px] lg:hidden"
          />
          <div
            id="mobile-nav-drawer"
            className="relative z-40 max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-[#E5ECF6] bg-white px-4 pb-6 pt-2 shadow-xl sm:max-h-[calc(100dvh-78px)] sm:px-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={handleNavClick}
                    className={`flex min-h-[54px] items-center justify-between border-b border-[#EBF0F7] text-[1.125rem] font-medium ${
                      isActive ? 'text-[#155EEF]' : 'text-[#0B1A33]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="text-[0.95rem] font-semibold text-[#155EEF]">
                        Current
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onBookClick();
              }}
              className="mt-5 inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#155EEF] px-6 py-3 text-[1.125rem] font-semibold text-white transition-colors hover:bg-[#0F4CD1]"
            >
              Book on WhatsApp
            </button>
          </div>
        </>
      )}
    </header>
  );
}
