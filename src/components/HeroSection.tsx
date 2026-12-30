import { useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  Check,
  Copy,
  MessageCircle,
  Phone,
  Stethoscope,
} from 'lucide-react';
import {
  CLINIC_CONFIG,
  HERO_IMAGES,
  getClinicTodayStatus,
} from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
}

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [imgError, setImgError] = useState(false);
  const todayStatus = getClinicTodayStatus();

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_CONFIG.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip bg-gradient-to-b from-[#F2F7FF] via-[#F6F9FF] to-white pb-10 pt-7 sm:pb-16 sm:pt-12 lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#155EEF]/[0.05] blur-3xl lg:h-[520px] lg:w-[520px]"
      />

      <div className="relative mx-auto w-full max-w-[1260px] px-4 sm:px-8">
        <div className="grid items-center gap-9 sm:gap-12 lg:grid-cols-[1.03fr_1.05fr] lg:gap-12">
          {/* Left Column */}
          <div className="max-w-[600px]">
            <p className="mb-3 text-[1rem] font-semibold text-[#155EEF] sm:mb-4">
              {CLINIC_CONFIG.city}
              <span aria-hidden="true" className="mx-2 text-[#8EA2BF]">
                ·
              </span>
              <span className="font-medium text-[#3B4E6B]">
                General, Dental &amp; Skin
              </span>
            </p>

            <h1
              id="hero-heading"
              className="text-[clamp(2.15rem,8vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B1A33]"
            >
              Your Family&rsquo;s{' '}
              <span className="relative inline-block text-[#155EEF]">
                Health,
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[4px] rounded-full bg-[#155EEF]"
                />
              </span>{' '}
              Our First Priority
            </h1>

            <p className="mt-4 max-w-[48ch] text-[1.125rem] leading-[1.68] text-[#3B4E6B] sm:mt-5 sm:text-[1.1875rem]">
              Clear, unhurried consultations for adults, children, and older
              family members. Browse sample fees and book a convenient time on
              WhatsApp.
            </p>

            {/* Primary & Secondary Actions (min 52px tall) */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#155EEF] px-7 py-3 text-[1.125rem] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(21,94,239,0.5)] transition-all duration-150 hover:bg-[#0F4CD1] active:translate-y-px sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Book on WhatsApp
              </button>

              <a
                href="#services"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#C2D4EE] bg-white px-6 py-3 text-[1.125rem] font-semibold text-[#0B1A33] transition-colors duration-150 hover:border-[#155EEF] hover:bg-[#EFF5FF] hover:text-[#155EEF] sm:w-auto"
              >
                View Services &amp; Fees
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>

            {/* Quick-call card with 48px+ touch targets */}
            <div className="mt-6 flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[#DCE6F5] bg-white p-4 shadow-[0_8px_24px_-12px_rgba(11,26,51,0.08)] sm:mt-8 sm:max-w-[490px] sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EFF5FF] text-[#155EEF]"
                >
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.95rem] font-medium text-[#4A5C75]">
                    Phone / WhatsApp (Placeholder)
                  </p>
                  <a
                    href={`tel:+${CLINIC_CONFIG.whatsappDigits}`}
                    className="tabular-nums inline-flex min-h-[48px] items-center text-[1.125rem] font-bold tracking-[-0.01em] text-[#0B1A33] hover:text-[#155EEF] sm:min-h-0"
                  >
                    {CLINIC_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex min-h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#C7D7EE] bg-[#F8FAFE] px-5 py-2.5 text-[1rem] font-semibold text-[#0B1A33] transition-colors hover:border-[#155EEF] hover:text-[#155EEF] sm:w-auto"
                aria-label="Copy clinic phone number"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-4 w-4 text-[#155EEF]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Optimized WebP + JPEG hero portrait with zero CLS dimensions */}
          <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
            <div className="relative overflow-hidden rounded-[22px] border border-[#DFE8F5] bg-[#E8F1FE] shadow-[0_24px_60px_-20px_rgba(11,26,51,0.16)] sm:rounded-[28px]">
              {!imgError ? (
                <picture>
                  <source srcSet={HERO_IMAGES.team.webp} type="image/webp" />
                  <img
                    src={HERO_IMAGES.team.jpg}
                    width={HERO_IMAGES.team.width}
                    height={HERO_IMAGES.team.height}
                    fetchPriority="high"
                    decoding="async"
                    alt="Three smiling physicians at Sehat Family Clinic wearing crisp white coats and stethoscopes in a bright sunlit clinic"
                    onError={() => setImgError(true)}
                    className="aspect-[4/3] w-full object-cover object-top sm:aspect-[5/4] lg:aspect-[10/9]"
                  />
                </picture>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFF5FF] to-[#DBEAFE] p-8 text-center">
                  <Stethoscope className="h-12 w-12 text-[#155EEF]" aria-hidden="true" />
                  <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0B1A33]">
                    {CLINIC_CONFIG.name}
                  </p>
                  <p className="text-[1.125rem] text-[#3B4E6B]">
                    General, Dental &amp; Skin Care · Gujranwala
                  </p>
                </div>
              )}
            </div>

            {/* Utility cards sit below photo on mobile/tablet so faces are never covered; float at lg+ */}
            <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-2 lg:mt-0 lg:block">
              <div className="rounded-2xl border border-[#DCE6F5] bg-white/95 p-4 shadow-[0_14px_34px_-12px_rgba(11,26,51,0.14)] backdrop-blur lg:absolute lg:right-4 lg:top-5 lg:max-w-[265px]">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF5FF] text-[#155EEF]"
                  >
                    <CalendarClock className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.9rem] font-semibold text-[#4A5C75]">
                      {todayStatus.scheduleLabel} · Sample
                    </p>
                    <p className="tabular-nums text-[1.05rem] font-bold leading-snug text-[#0B1A33]">
                      {todayStatus.todayHours}
                    </p>
                    <p className="mt-0.5 text-[0.9rem] font-semibold text-[#155EEF]">
                      {todayStatus.isOpen ? 'Within sample hours' : 'Outside sample hours'}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="#services"
                className="group flex min-h-[72px] items-center gap-3.5 rounded-2xl border border-[#DCE6F5] bg-white/95 p-4 text-left shadow-[0_14px_34px_-12px_rgba(11,26,51,0.14)] backdrop-blur transition-transform duration-150 hover:-translate-y-0.5 lg:absolute lg:bottom-5 lg:left-4 lg:max-w-[270px]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#155EEF] text-white"
                >
                  <Stethoscope className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[1.05rem] font-bold text-[#0B1A33]">
                    3 Departments
                  </p>
                  <p className="flex items-center gap-1 text-[0.95rem] font-medium text-[#3B4E6B] group-hover:text-[#155EEF]">
                    8 sample services
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Full-width clinic summary strip */}
        <dl className="mt-10 grid grid-cols-1 gap-5 border-t border-[#DCE6F5] pt-6 sm:mt-12 sm:grid-cols-3 sm:gap-8 sm:pt-7">
          <div>
            <dt className="text-[1rem] font-medium text-[#4A5C75]">
              Departments
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-display)] text-[1.28rem] font-bold text-[#0B1A33]">
              General, Dental &amp; Skin
            </dd>
          </div>
          <div>
            <dt className="text-[1rem] font-medium text-[#4A5C75]">
              Monday – Saturday (Sample)
            </dt>
            <dd className="tabular-nums mt-1 font-[family-name:var(--font-display)] text-[1.28rem] font-bold text-[#0B1A33]">
              9:00 AM – 9:00 PM
            </dd>
          </div>
          <div>
            <dt className="text-[1rem] font-medium text-[#4A5C75]">
              Sunday (Sample)
            </dt>
            <dd className="tabular-nums mt-1 font-[family-name:var(--font-display)] text-[1.28rem] font-bold text-[#0B1A33]">
              10:00 AM – 2:00 PM
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
