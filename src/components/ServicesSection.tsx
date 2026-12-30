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
      className="focus-on-dark px-2.5 py-4 sm:px-5 lg:px-6"
    >
      {/* Signature royal-blue rounded showcase band */}
      <div className="relative mx-auto w-full max-w-[1380px] overflow-hidden rounded-[22px] bg-[#1353D8] px-4 py-10 text-white shadow-[0_28px_60px_-24px_rgba(19,83,216,0.45)] sm:rounded-[34px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-white/[0.08] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full bg-[#0A2F86]/45 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1200px]">
          {/* Section Header (high-contrast white on #1353D8 = 6.1:1+) */}
          <div className="grid gap-5 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="text-[1rem] font-semibold text-[#EFF5FF]">
                Services &amp; Sample Fees
              </p>
              <h2
                id="services-heading"
                className="mt-2 text-[clamp(1.85rem,5vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white"
              >
                Comprehensive Care, Clear Sample Fees
              </h2>
              <p className="mt-3 max-w-[54ch] text-[1.125rem] leading-[1.65] text-white">
                Filter by department or search a consultation, then select
                Request Slot to prepare your WhatsApp booking message.
              </p>
            </div>

            <div className="rounded-2xl border border-white/30 bg-[#0D3DA4]/70 p-4 text-[1.02rem] leading-[1.6] text-white sm:p-5">
              <strong className="font-bold text-white">Demo notice:</strong>{' '}
              Services and PKR fees below are unverified samples for preview.
              Please confirm real rates and availability directly with the clinic.
            </div>
          </div>

          {/* Interactive Filter Tabs (48px+ tap targets) + Instant Search */}
          <div className="mt-8 flex flex-col gap-4 border-b border-white/25 pb-6 sm:mt-9 md:flex-row md:items-center md:justify-between">
            <div
              role="group"
              aria-label="Filter medical services by department"
              className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(opt.id)}
                    className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-[1.05rem] font-semibold transition-colors duration-150 ${
                      isActive
                        ? 'bg-white text-[#0D3FA8] shadow-sm'
                        : 'border border-white/30 bg-[#0D3DA4]/55 text-white hover:bg-[#0D3DA4]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={`tabular-nums text-[0.95rem] ${
                        isActive ? 'text-[#0D3FA8]' : 'text-[#EFF5FF]'
                      }`}
                    >
                      {counts[opt.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:max-w-[320px]">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services..."
                aria-label="Search medical services"
                className="min-h-[48px] w-full rounded-xl border border-white/40 bg-[#0D3DA4]/65 pl-12 pr-12 text-[1.125rem] text-white placeholder:text-white/85 transition-colors focus:border-white focus:bg-[#0D3DA4]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-0 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl text-white hover:bg-white/15"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>

          {/* Department Visual Strip (WebP + JPEG fallback, explicit dimensions, lazy below fold) */}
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
                className={`overflow-hidden rounded-2xl border border-white/25 bg-[#0D3DA4]/60 ${
                  visibleDepartments.length === 1
                    ? 'grid grid-cols-1 items-center sm:grid-cols-[320px_1fr]'
                    : ''
                }`}
              >
                <picture>
                  <source srcSet={dept.image.webp} type="image/webp" />
                  <img
                    src={dept.image.jpg}
                    width={dept.image.width}
                    height={dept.image.height}
                    alt={dept.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full object-cover ${
                      visibleDepartments.length === 1
                        ? 'aspect-[4/3] h-full'
                        : 'aspect-[16/10]'
                    }`}
                  />
                </picture>
                <figcaption className="p-4 sm:p-5">
                  <p className="text-[0.9rem] font-medium text-[#EFF5FF]">
                    Department
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-display)] text-[1.22rem] font-bold text-white">
                    {dept.name}
                  </p>
                  {visibleDepartments.length === 1 && (
                    <p className="mt-2 max-w-[52ch] text-[1.125rem] leading-[1.6] text-white">
                      {dept.tagline}
                    </p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Live Count Announcement */}
          <p className="mt-6 text-[1.05rem] font-medium text-white sm:mt-7" aria-live="polite">
            Showing {filteredServices.length}{' '}
            {filteredServices.length === 1 ? 'service' : 'services'}
            {activeFilter !== 'all' ? ` in ${activeFilter}` : ''}
            {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}.
          </p>

          {/* Service Cards Grid */}
          {filteredServices.length > 0 ? (
            <div className="focus-on-light mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredServices.map((service) => {
                const directWa = buildWhatsAppUrl(
                  `Hello ${CLINIC_CONFIG.name}, I would like to book ${service.name} (${service.fee} sample fee). Please share available times and confirm the fee.`
                );
                return (
                  <article
                    key={service.id}
                    className="flex h-full flex-col rounded-2xl bg-white p-5 text-[#0B1A33] shadow-[0_12px_30px_-14px_rgba(7,18,36,0.3)] transition-transform duration-150 hover:-translate-y-0.5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.95rem] font-medium text-[#4A5C75]">
                          {service.categoryLabel}
                          <span aria-hidden="true" className="mx-1.5 text-[#9CB0CB]">
                            ·
                          </span>
                          Sample fee
                        </p>
                        <h3 className="mt-1 font-[family-name:var(--font-display)] text-[1.32rem] font-bold leading-snug text-[#0B1A33] sm:text-[1.4rem]">
                          {service.name}
                        </h3>
                      </div>

                      <p className="tabular-nums shrink-0 text-[1.28rem] font-bold text-[#1353D8]">
                        {service.fee}
                      </p>
                    </div>

                    <p className="mt-3 flex-grow text-[1.125rem] leading-[1.6] text-[#3B4E6B]">
                      {service.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5ECF6] pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectServiceForBooking(service)}
                        className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-[#EFF5FF] px-5 py-2.5 text-[1rem] font-semibold text-[#1353D8] transition-colors hover:bg-[#1353D8] hover:text-white"
                      >
                        Request Slot
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <a
                        href={directWa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap px-3 text-[1rem] font-semibold text-[#0B1A33] transition-colors hover:text-[#1353D8]"
                        aria-label={`Book ${service.name} (${service.fee}) on WhatsApp`}
                      >
                        <MessageCircle className="h-5 w-5 text-[#1353D8]" aria-hidden="true" />
                        Book on WhatsApp
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-white/30 bg-[#0D3DA4]/65 p-10 text-center">
              <p className="font-[family-name:var(--font-display)] text-[1.4rem] font-bold text-white">
                No services match your filter.
              </p>
              <p className="mt-2 text-[1.125rem] text-white">
                Try clearing your search or viewing all departments.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl bg-white px-6 py-3 text-[1.05rem] font-semibold text-[#0D3FA8] transition-colors hover:bg-[#EFF5FF]"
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
