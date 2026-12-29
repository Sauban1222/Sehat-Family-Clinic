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
  buildWhatsAppUrl,
  getClinicTodayStatus,
} from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
}

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [imgError, setImgError] = useState(false);
  const todayStatus = getClinicTodayStatus();

  const generalWaUrl = buildWhatsAppUrl(
    `Hello ${CLINIC_CONFIG.name}, I would like to request an appointment. Please share available times and confirm the consultation fee.`
  );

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
      {/* Subtle architectural background glow matching the airy clinical style */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#155EEF]/[0.05] blur-3xl lg:h-[520px] lg:w-[520px]"
      />

      <div className="relative mx-auto w-full max-w-[1260px] px-4 sm:px-8">
        <div className="grid items-center gap-9 sm:gap-12 lg:grid-cols-[1.03fr_1.05fr] lg:gap-12">
          {/* Left Column */}
          <div className="max-w-[600px]">
            <p className="mb-3 text-[0.85rem] font-semibold tracking-[0.02em] text-[#155EEF] sm:mb-4 sm:text-[0.9rem]">
              {CLINIC_CONFIG.city}
              <span aria-hidden="true" className="mx-2 text-[#94A9C7]">
                ·
              </span>
              <span className="font-medium text-[#4A5C75]">
                General, Dental &amp; Skin Practice
              </span>
            </p>

            <h1
              id="hero-heading"
              className="text-[clamp(2rem,8.4vw,3.85rem)] font-bold leading-[1.08] tracking-[-0.032em] text-[#0B1A33]"
            >
              Your Family&rsquo;s{' '}
              <span className="relative inline-block text-[#155EEF]">
                Health,
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[3.5px] rounded-full bg-[#155EEF]/85 sm:h-[4px]"
                />
              </span>{' '}
              Our First Priority
            </h1>

            <p className="mt-4 max-w-[50ch] text-[1rem] leading-[1.65] text-[#4A5C75] sm:mt-5 sm:text-[1.12rem]">
              Clear, unhurried consultations for adults, children, and older
              family members. Browse sample fees and request a convenient time
              directly on WhatsApp.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#155EEF] px-7 py-3 text-[1rem] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(21,94,239,0.5)] transition-all duration-150 hover:bg-[#0F4CD1] active:translate-y-px sm:w-auto"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#C7D7EE] bg-white px-6 py-3 text-[1rem] font-semibold text-[#0B1A33] transition-colors duration-150 hover:border-[#155EEF] hover:bg-[#EFF5FF] hover:text-[#155EEF] sm:w-auto"
              >
                <MessageCircle className="h-[18px] w-[18px] text-[#155EEF]" aria-hidden="true" />
                WhatsApp Direct
              </a>
            </div>

            {/* Clean quick-call card (inspired by reference hotline bar, upgraded with 1-click Copy) */}
            <div className="mt-6 flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[#E1E9F4] bg-white p-3.5 shadow-[0_8px_24px_-12px_rgba(11,26,51,0.08)] sm:mt-8 sm:max-w-[460px] sm:flex-row sm:items-center sm:p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF5FF] text-[#155EEF] sm:h-12 sm:w-12"
                >
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.78rem] font-medium text-[#5A6D87] sm:text-[0.8rem]">
                    Clinic Phone / WhatsApp (Placeholder)
                  </p>
                  <a
                    href={`tel:+${CLINIC_CONFIG.whatsappDigits}`}
                    className="tabular-nums text-[1.02rem] font-bold tracking-[-0.01em] text-[#0B1A33] hover:text-[#155EEF] sm:text-[1.06rem]"
                  >
                    {CLINIC_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D4DFEE] bg-[#F8FAFE] px-4 py-2 text-[0.86rem] font-semibold text-[#1E3354] transition-colors hover:border-[#155EEF] hover:text-[#155EEF] sm:min-h-[40px] sm:w-auto sm:px-3.5"
                aria-label="Copy clinic phone number"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#155EEF]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Doctor trio portrait + 2 clean functional floating cards */}
          <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
            <div className="relative overflow-hidden rounded-[22px] border border-[#DFE8F5] bg-[#E8F1FE] shadow-[0_24px_60px_-20px_rgba(11,26,51,0.16)] sm:rounded-[28px]">
              {!imgError ? (
                <img
                  src={HERO_IMAGES.team}
                  alt="Smiling physicians at Sehat Family Clinic wearing crisp white coats and stethoscopes in a bright sunlit clinic"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-[4/3] w-full object-cover object-top sm:aspect-[5/4] lg:aspect-[10/9]"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFF5FF] to-[#DBEAFE] p-8 text-center">
                  <Stethoscope className="h-12 w-12 text-[#155EEF]" aria-hidden="true" />
                  <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#0B1A33]">
                    {CLINIC_CONFIG.name}
                  </p>
                  <p className="text-sm text-[#4A5C75]">
                    General, Dental &amp; Skin Care · Gujranwala
                  </p>
                </div>
              )}
            </div>

            {/* Utility cards sit cleanly below the photo on mobile/tablet so faces are never covered; float at lg+ */}
            <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-2 lg:mt-0 lg:block">
              <div className="rounded-2xl border border-[#E2EAF5] bg-white/95 p-4 shadow-[0_14px_34px_-12px_rgba(11,26,51,0.14)] backdrop-blur lg:absolute lg:right-4 lg:top-5 lg:max-w-[232px]">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF5FF] text-[#155EEF]"
                  >
                    <CalendarClock className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.76rem] font-semibold text-[#5A6D87]">
                      {todayStatus.scheduleLabel} · Sample
                    </p>
                    <p className="tabular-nums text-[0.96rem] font-bold leading-snug text-[#0B1A33]">
                      {todayStatus.todayHours}
                    </p>
                    <p className="mt-0.5 text-[0.78rem] font-medium text-[#155EEF]">
                      {todayStatus.isOpen ? 'Within sample hours' : 'Outside sample hours'}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="#services"
                className="group flex items-center gap-3.5 rounded-2xl border border-[#E2EAF5] bg-white/95 p-4 text-left shadow-[0_14px_34px_-12px_rgba(11,26,51,0.14)] backdrop-blur transition-transform duration-150 hover:-translate-y-0.5 lg:absolute lg:bottom-5 lg:left-4 lg:max-w-[248px]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#155EEF] text-white"
                >
                  <Stethoscope className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.96rem] font-bold text-[#0B1A33]">
                    3 Core Departments
                  </p>
                  <p className="flex items-center gap-1 text-[0.82rem] font-medium text-[#4A5C75] group-hover:text-[#155EEF]">
                    Browse 8 sample services
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Clean full-width summary strip below the hero split */}
        <dl className="mt-10 grid grid-cols-1 gap-5 border-t border-[#E2EBF6] pt-6 sm:mt-12 sm:grid-cols-3 sm:gap-8 sm:pt-7">
          <div>
            <dt className="text-[0.84rem] font-medium text-[#5A6D87]">
              Departments Under One Roof
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-display)] text-[1.22rem] font-bold text-[#0B1A33]">
              General, Dental &amp; Skin
            </dd>
          </div>
          <div>
            <dt className="text-[0.84rem] font-medium text-[#5A6D87]">
              Monday – Saturday (Sample)
            </dt>
            <dd className="tabular-nums mt-1 font-[family-name:var(--font-display)] text-[1.22rem] font-bold text-[#0B1A33]">
              9:00 AM – 9:00 PM
            </dd>
          </div>
          <div>
            <dt className="text-[0.84rem] font-medium text-[#5A6D87]">
              Sunday (Sample)
            </dt>
            <dd className="tabular-nums mt-1 font-[family-name:var(--font-display)] text-[1.22rem] font-bold text-[#0B1A33]">
              10:00 AM – 2:00 PM
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
