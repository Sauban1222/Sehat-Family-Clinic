import { ArrowUp } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppUrl } from '../data/clinicData';
import { BrandMark } from './Navbar';

export default function Footer() {
  const year = new Date().getFullYear();
  const generalWaUrl = buildWhatsAppUrl(
    `Hello ${CLINIC_CONFIG.name}, I would like to book an appointment. Please share available times and confirm the consultation fee.`
  );

  return (
    <footer className="focus-on-dark bg-[#081529] text-[#E8EFFA]">
      <div className="mx-auto w-full max-w-[1260px] px-4 pb-10 pt-12 sm:px-8 sm:pt-16">
        <div className="grid grid-cols-1 gap-9 border-b border-white/15 pb-10 sm:grid-cols-2 sm:gap-10 sm:pb-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="inline-flex min-h-[48px] max-w-full items-center gap-2.5 whitespace-nowrap text-white no-underline sm:gap-3"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center sm:h-[38px] sm:w-[38px]">
                <BrandMark light size={38} />
              </span>
              <span className="truncate font-[family-name:var(--font-display)] text-[1.1rem] tracking-[-0.03em] sm:text-[1.24rem]">
                <span className="font-bold text-[#9CC2FF]">Sehat</span>{' '}
                <span className="font-semibold text-white">Family Clinic</span>
              </span>
            </a>
            <p className="mt-4 max-w-[34ch] text-[1.06rem] leading-[1.6] text-[#CBD7EB]">
              Accessible general, dental, and skin healthcare for families in{' '}
              {CLINIC_CONFIG.city}.
            </p>
          </div>

          <div>
            <h3 className="text-[0.95rem] font-semibold text-[#B9D2FF]">
              Navigation
            </h3>
            <ul className="mt-3 space-y-1 text-[1.05rem]">
              {[
                { href: '#home', label: 'Home' },
                { href: '#services', label: 'Services' },
                { href: '#about', label: 'About' },
                { href: '#team', label: 'Care Team' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[48px] items-center text-[#E4ECF8] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.95rem] font-semibold text-[#B9D2FF]">
              Opening Hours (Sample)
            </h3>
            <ul className="mt-3 space-y-3 text-[1.05rem] text-[#E4ECF8]">
              <li className="tabular-nums">Mon–Sat: 9:00 AM – 9:00 PM</li>
              <li className="tabular-nums">Sun: 10:00 AM – 2:00 PM</li>
              <li className="text-[#CBD7EB]">Confirm directly with clinic</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[0.95rem] font-semibold text-[#B9D2FF]">
              Contact
            </h3>
            <ul className="mt-3 space-y-1 text-[1.05rem]">
              <li className="flex min-h-[40px] items-center text-[#E4ECF8]">
                {CLINIC_CONFIG.city}
              </li>
              <li>
                <a
                  href={`tel:+${CLINIC_CONFIG.whatsappDigits}`}
                  className="tabular-nums inline-flex min-h-[48px] items-center text-[#E4ECF8] transition-colors hover:text-white"
                >
                  {CLINIC_CONFIG.phoneDisplay} (Placeholder)
                </a>
              </li>
              <li>
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center text-[#E4ECF8] transition-colors hover:text-white"
                >
                  Book on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-7 sm:flex-row sm:items-center">
          <p className="max-w-[66ch] text-[0.98rem] leading-[1.6] text-[#CBD7EB]">
            &copy; {year} {CLINIC_CONFIG.name}. Fees, timings, staff profiles,
            address, and contact numbers are demonstration placeholders awaiting
            verification.
          </p>
          <a
            href="#home"
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/35 px-5 py-2.5 text-[1rem] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
