import { ArrowUp } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppUrl } from '../data/clinicData';
import { BrandMark } from './Navbar';

export default function Footer() {
  const year = new Date().getFullYear();
  const generalWaUrl = buildWhatsAppUrl(
    `Hello ${CLINIC_CONFIG.name}, I would like to request an appointment. Please share available times and confirm the consultation fee.`
  );

  return (
    <footer className="bg-[#081529] text-[#E4ECF8]">
      <div className="mx-auto w-full max-w-[1260px] px-4 pb-9 pt-12 sm:px-8 sm:pb-10 sm:pt-16">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 sm:grid-cols-2 sm:gap-10 sm:pb-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="inline-flex max-w-full items-center gap-2.5 whitespace-nowrap text-white no-underline sm:gap-3"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center sm:h-[38px] sm:w-[38px]">
                <BrandMark light size={38} />
              </span>
              <span className="truncate font-[family-name:var(--font-display)] text-[1.08rem] tracking-[-0.03em] sm:text-[1.24rem]">
                <span className="font-extrabold text-[#7FB0FF]">Sehat</span>{' '}
                <span className="font-semibold text-white">Family Clinic</span>
              </span>
            </a>
            <p className="mt-4 max-w-[34ch] text-[0.94rem] leading-[1.6] text-[#A8B9D2] sm:text-[0.95rem]">
              Accessible general, dental, and skin healthcare for families in{' '}
              {CLINIC_CONFIG.city}.
            </p>
          </div>

          <div>
            <h3 className="text-[0.84rem] font-semibold text-[#8FB5FF]">
              Navigation
            </h3>
            <ul className="mt-3 space-y-1 text-[0.95rem] sm:mt-4 sm:space-y-2">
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
                    className="inline-flex min-h-[38px] items-center text-[#CBD7EB] transition-colors hover:text-white sm:min-h-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.84rem] font-semibold text-[#8FB5FF]">
              Opening Hours (Sample)
            </h3>
            <ul className="mt-3 space-y-2 text-[0.95rem] text-[#CBD7EB] sm:mt-4 sm:space-y-2.5">
              <li className="tabular-nums">Mon–Sat: 9:00 AM – 9:00 PM</li>
              <li className="tabular-nums">Sun: 10:00 AM – 2:00 PM</li>
              <li className="text-[#A8B9D2]">Confirm directly with clinic</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[0.84rem] font-semibold text-[#8FB5FF]">
              Contact
            </h3>
            <ul className="mt-3 space-y-1.5 text-[0.95rem] sm:mt-4 sm:space-y-2.5">
              <li className="text-[#CBD7EB]">{CLINIC_CONFIG.city}</li>
              <li>
                <a
                  href={`tel:+${CLINIC_CONFIG.whatsappDigits}`}
                  className="tabular-nums inline-flex min-h-[38px] items-center text-[#CBD7EB] transition-colors hover:text-white sm:min-h-0"
                >
                  {CLINIC_CONFIG.phoneDisplay} (Placeholder)
                </a>
              </li>
              <li>
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center text-[#CBD7EB] transition-colors hover:text-white sm:min-h-0"
                >
                  WhatsApp Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center sm:pt-7">
          <p className="max-w-[66ch] text-[0.85rem] leading-[1.55] text-[#9EB0CA] sm:text-[0.86rem]">
            &copy; {year} {CLINIC_CONFIG.name}. Fees, timings, staff profiles,
            address, and contact numbers are demonstration placeholders awaiting
            verification.
          </p>
          <a
            href="#home"
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 px-4 py-2 text-[0.9rem] font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10 sm:min-h-[42px] sm:w-auto sm:text-[0.88rem]"
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
