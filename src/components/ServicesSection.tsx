import { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle, Search, X } from 'lucide-react';
import {
  CLINIC_CONFIG,
  DEPARTMENTS,
  SERVICES,
  buildWhatsAppUrl,
  type ClinicService,
  type FilterId,
} from '../data/clinicData';

interface ServicesSectionProps {
  onSelectServiceForBooking: (service: ClinicService) => void;
}

const FILTER_OPTIONS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'general', label: 'General' },
  { id: 'dental', label: 'Dental' },
  { id: 'skin', label: 'Skin' },
];

export default function ServicesSection({
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => {
    return {
      all: SERVICES.length,
      general: SERVICES.filter((s) => s.category === 'general').length,
      dental: SERVICES.filter((s) => s.category === 'dental').length,
      skin: SERVICES.filter((s) => s.category === 'skin').length,
    };
  }, []);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesCat =
        activeFilter === 'all' || service.category === activeFilter;
      const matchesQuery =
        query.length === 0 ||
        service.name.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query) ||
        service.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [activeFilter, searchQuery]);

  const visibleDepartments = useMemo(() => {
    if (activeFilter === 'all') return DEPARTMENTS;
    return DEPARTMENTS.filter((d) => d.id === activeFilter);
  }, [activeFilter]);

  const handleReset = () => {
    setActiveFilter('all');
    setSearchQuery('');
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="px-2.5 py-4 sm:px-5 lg:px-6"
    >
      {/* Signature royal-blue rounded showcase band inspired by the modern WECARE aesthetic */}
      <div className="relative mx-auto w-full max-w-[1380px] overflow-hidden rounded-[22px] bg-[#155EEF] px-4 py-10 text-white shadow-[0_28px_60px_-24px_rgba(21,94,239,0.45)] sm:rounded-[34px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-white/[0.08] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full bg-[#0A2F86]/45 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1200px]">
          {/* Section Header */}
          <div className="grid gap-5 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="text-[0.86rem] font-semibold text-white/80 sm:text-[0.88rem]">
                Services &amp; Sample Fees
              </p>
              <h2
                id="services-heading"
                className="mt-2 text-[clamp(1.75rem,5.2vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.028em] text-white"
              >
                Comprehensive Care, Clear Sample Fees
              </h2>
              <p className="mt-3 max-w-[54ch] text-[0.98rem] leading-[1.6] text-white/85 sm:text-[1.03rem]">
                Filter by department or search a consultation type, then tap
                Request Slot to prepare your WhatsApp message in seconds.
              </p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-[0.88rem] leading-[1.55] text-white/95 backdrop-blur-sm sm:text-[0.9rem]">
              <strong className="font-semibold text-white">Demo notice:</strong>{' '}
              Services and PKR fees below are unverified samples for preview.
              Please confirm real rates and availability directly with the clinic.
            </div>
          </div>

          {/* Interactive Filter Tabs + Instant Search */}
          <div className="mt-8 flex flex-col gap-4 border-b border-white/20 pb-5 sm:mt-9 sm:pb-6 md:flex-row md:items-center md:justify-between">
            <div
              role="group"
              aria-label="Filter medical services by department"
              className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(opt.id)}
                    className={`inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-[0.95rem] font-semibold transition-colors duration-150 sm:min-h-[44px] ${
                      isActive
                        ? 'bg-white text-[#0F4CD1] shadow-sm'
                        : 'bg-white/12 text-white hover:bg-white/20'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={`tabular-nums text-[0.84rem] ${
                        isActive ? 'text-[#0F4CD1]/75' : 'text-white/75'
                      }`}
                    >
                      {counts[opt.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:max-w-[290px]">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search consultations..."
                aria-label="Search medical services"
                className="min-h-[46px] w-full rounded-xl border border-white/25 bg-white/12 pl-10 pr-10 text-[1rem] text-white placeholder:text-white/65 transition-colors focus:border-white focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 sm:min-h-[44px] sm:text-[0.95rem]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-white/80 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Department Visual Strip */}
          <div
            className={`mt-7 grid gap-4 sm:mt-8 ${
              visibleDepartments.length === 1
                ? 'grid-cols-1'
                : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {visibleDepartments.map((dept) => (
              <figure
                key={dept.id}
                className={`overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm ${
                  visibleDepartments.length === 1
                    ? 'grid grid-cols-1 items-center sm:grid-cols-[320px_1fr]'
                    : ''
                }`}
              >
                <img
                  src={dept.image}
                  alt={dept.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className={`w-full object-cover ${
                    visibleDepartments.length === 1
                      ? 'aspect-[4/3] h-full'
                      : 'aspect-[16/10]'
                  }`}
                />
                <figcaption className="p-4 sm:p-5">
                  <p className="text-[0.78rem] font-semibold text-white/75">
                    Department
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-display)] text-[1.16rem] font-bold text-white sm:text-[1.2rem]">
                    {dept.name}
                  </p>
                  {visibleDepartments.length === 1 && (
                    <p className="mt-2 max-w-[52ch] text-[0.94rem] leading-[1.55] text-white/85 sm:text-[0.95rem]">
                      {dept.tagline}
                    </p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Live Count Announcement */}
          <p className="mt-6 text-[0.9rem] text-white/80 sm:mt-7 sm:text-[0.92rem]" aria-live="polite">
            Showing {filteredServices.length}{' '}
            {filteredServices.length === 1 ? 'service' : 'services'}
            {activeFilter !== 'all' ? ` in ${activeFilter}` : ''}
            {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}.
          </p>

          {/* Service Cards Grid */}
          {filteredServices.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2">
              {filteredServices.map((service) => {
                const directWa = buildWhatsAppUrl(
                  `Hello ${CLINIC_CONFIG.name}, I would like to request an appointment for ${service.name} (${service.fee} sample fee). Please share available times and confirm the fee.`
                );
                return (
                  <article
                    key={service.id}
                    className="flex h-full flex-col rounded-2xl bg-white p-4 text-[#0B1A33] shadow-[0_12px_30px_-14px_rgba(7,18,36,0.3)] transition-transform duration-150 hover:-translate-y-0.5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.78rem] font-medium text-[#5A6D87] sm:text-[0.8rem]">
                          {service.categoryLabel}
                          <span aria-hidden="true" className="mx-1.5 text-[#B6C5DC]">
                            ·
                          </span>
                          Sample fee
                        </p>
                        <h3 className="mt-1 font-[family-name:var(--font-display)] text-[1.18rem] font-bold leading-snug text-[#0B1A33] sm:text-[1.28rem]">
                          {service.name}
                        </h3>
                      </div>

                      <p className="tabular-nums shrink-0 text-[1.12rem] font-bold text-[#155EEF] sm:text-[1.18rem]">
                        {service.fee}
                      </p>
                    </div>

                    <p className="mt-2.5 flex-grow text-[0.95rem] leading-[1.6] text-[#4A5C75] sm:text-[0.98rem]">
                      {service.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EBF0F7] pt-3.5 sm:mt-5 sm:pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectServiceForBooking(service)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#EFF5FF] px-4 py-2 text-[0.9rem] font-semibold text-[#155EEF] transition-colors hover:bg-[#155EEF] hover:text-white"
                      >
                        Request Slot
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <a
                        href={directWa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 text-[0.9rem] font-semibold text-[#3B4E6B] transition-colors hover:text-[#155EEF]"
                        aria-label={`Inquire about ${service.name} (${service.fee}) on WhatsApp`}
                      >
                        <MessageCircle className="h-4 w-4 text-[#155EEF]" aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-white/25 bg-white/10 p-10 text-center backdrop-blur-sm">
              <p className="font-[family-name:var(--font-display)] text-[1.3rem] font-semibold text-white">
                No consultations match your filter.
              </p>
              <p className="mt-1.5 text-[0.95rem] text-white/80">
                Try clearing your search or viewing all departments.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-xl bg-white px-6 py-2.5 text-[0.95rem] font-semibold text-[#0F4CD1] transition-colors hover:bg-[#EFF5FF]"
              >
                Show All Services
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
