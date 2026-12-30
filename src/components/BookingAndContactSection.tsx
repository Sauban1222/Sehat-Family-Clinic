import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  CLINIC_CONFIG,
  DEPARTMENTS,
  SERVICES,
  TIME_WINDOWS,
  buildWhatsAppUrl,
  type DepartmentId,
} from '../data/clinicData';

interface BookingAndContactSectionProps {
  selectedDepartment: DepartmentId;
  selectedServiceId: string;
  onDepartmentChange: (dept: DepartmentId) => void;
  onServiceChange: (serviceId: string) => void;
  bookingFocusKey: number;
}

const DAY_OPTIONS = ['Today', 'Tomorrow', 'This Week', 'Flexible'] as const;
type DayOption = (typeof DAY_OPTIONS)[number];

export default function BookingAndContactSection({
  selectedDepartment,
  selectedServiceId,
  onDepartmentChange,
  onServiceChange,
  bookingFocusKey,
}: BookingAndContactSectionProps) {
  const [preferredDay, setPreferredDay] = useState<DayOption>('Tomorrow');
  const [timeWindowId, setTimeWindowId] =
    useState<(typeof TIME_WINDOWS)[number]['id']>('morning');
  const [patientName, setPatientName] = useState('');
  const [note, setNote] = useState('');
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [highlightCard, setHighlightCard] = useState(false);

  const todayDayIndex = new Date().getDay();

  useEffect(() => {
    if (bookingFocusKey === 0) return;
    setHighlightCard(true);
    const timer = window.setTimeout(() => setHighlightCard(false), 1400);
    return () => window.clearTimeout(timer);
  }, [bookingFocusKey]);

  const deptServices = useMemo(
    () => SERVICES.filter((s) => s.category === selectedDepartment),
    [selectedDepartment]
  );

  const activeService = useMemo(
    () =>
      SERVICES.find((s) => s.id === selectedServiceId) ||
      deptServices[0] ||
      SERVICES[0],
    [selectedServiceId, deptServices]
  );

  const activeTimeWindow =
    TIME_WINDOWS.find((w) => w.id === timeWindowId) || TIME_WINDOWS[0];

  const generatedMessage = useMemo(() => {
    const cleanName = patientName.trim();
    const cleanNote = note.trim();
    const lines = [
      `Hello ${CLINIC_CONFIG.name},`,
      `I would like to book an appointment for ${activeService.name} (${activeService.fee} sample fee).`,
      `Preferred time: ${preferredDay}, ${activeTimeWindow.label} (${activeTimeWindow.range}).`,
    ];
    if (cleanName) lines.push(`Patient name: ${cleanName}`);
    if (cleanNote) lines.push(`Note: ${cleanNote}`);
    lines.push('Please share available slots and confirm the current fee.');
    return lines.join('\n');
  }, [activeService, preferredDay, activeTimeWindow, patientName, note]);

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(generatedMessage),
    [generatedMessage]
  );

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      setCopiedMsg(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_CONFIG.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleResetBuilder = () => {
    setPreferredDay('Tomorrow');
    setTimeWindowId('morning');
    setPatientName('');
    setNote('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#E5ECF6] bg-[#F4F8FF] py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1260px] px-4 sm:px-8">
        <div className="max-w-[640px]">
          <p className="text-[1rem] font-semibold text-[#155EEF]">
            Appointments, Timings &amp; Location
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-[clamp(1.85rem,5vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1A33]"
          >
            Book on WhatsApp &amp; Plan Your Visit
          </h2>
          <p className="mt-3 text-[1.125rem] leading-[1.65] text-[#3B4E6B]">
            Prepare a clear appointment request in seconds, or copy the message
            to send from any phone.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
          {/* Left: Interactive WhatsApp Booking Builder */}
          <div
            id="book"
            className={`scroll-mt-24 rounded-[22px] border bg-white p-4 shadow-[0_18px_44px_-22px_rgba(11,26,51,0.14)] transition-all duration-300 sm:rounded-[26px] sm:p-8 ${
              highlightCard
                ? 'border-[#155EEF] ring-4 ring-[#155EEF]/15'
                : 'border-[#DDE6F4]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EBF0F7] pb-4 sm:pb-5">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-[1.32rem] font-bold text-[#0B1A33] sm:text-[1.42rem]">
                  Quick Appointment Builder
                </h3>
                <p className="mt-1 text-[1.02rem] text-[#4A5C75]">
                  Requests are confirmed only after the clinic replies.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetBuilder}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-[1rem] font-medium text-[#3B4E6B] transition-colors hover:bg-[#F4F8FF] hover:text-[#0B1A33]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {/* Department Segmented Selector */}
              <div>
                <span className="mb-2.5 block text-[1.05rem] font-semibold text-[#0B1A33]">
                  1. Department
                </span>
                <div
                  role="group"
                  aria-label="Choose clinic department"
                  className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#EEF3FB] p-1.5 sm:gap-2"
                >
                  {DEPARTMENTS.map((dept) => {
                    const active = selectedDepartment === dept.id;
                    return (
                      <button
                        key={dept.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onDepartmentChange(dept.id)}
                        className={`min-h-[48px] cursor-pointer whitespace-nowrap rounded-lg px-2 py-2.5 text-[1rem] font-semibold transition-all duration-150 ${
                          active
                            ? 'bg-white text-[#1353D8] shadow-sm'
                            : 'text-[#3B4E6B] hover:text-[#0B1A33]'
                        }`}
                      >
                        {dept.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Service Select */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="mb-2.5 block text-[1.05rem] font-semibold text-[#0B1A33]"
                >
                  2. Consultation Service
                </label>
                <select
                  id="booking-service"
                  value={activeService.id}
                  onChange={(e) => onServiceChange(e.target.value)}
                  className="min-h-[52px] w-full rounded-xl border border-[#C2D4EE] bg-white px-4 py-3 text-[1.125rem] font-medium text-[#0B1A33] transition-colors focus:border-[#155EEF]"
                >
                  {deptServices.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.name} — {srv.fee} (Sample)
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred Day */}
              <div>
                <span className="mb-2.5 block text-[1.05rem] font-semibold text-[#0B1A33]">
                  3. Preferred Day
                </span>
                <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
                  {DAY_OPTIONS.map((day) => {
                    const active = preferredDay === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPreferredDay(day)}
                        className={`min-h-[48px] cursor-pointer whitespace-nowrap rounded-xl border px-4 py-2.5 text-[1rem] font-semibold transition-colors ${
                          active
                            ? 'border-[#155EEF] bg-[#155EEF] text-white'
                            : 'border-[#C7D7EE] bg-white text-[#243957] hover:border-[#155EEF] hover:text-[#155EEF]'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Window */}
              <div>
                <span className="mb-2.5 block text-[1.05rem] font-semibold text-[#0B1A33]">
                  4. Time Window (Sample Hours)
                </span>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {TIME_WINDOWS.map((win) => {
                    const active = timeWindowId === win.id;
                    return (
                      <button
                        key={win.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTimeWindowId(win.id)}
                        className={`flex min-h-[60px] cursor-pointer flex-col items-start justify-center rounded-xl border px-4 py-2.5 text-left transition-colors ${
                          active
                            ? 'border-[#155EEF] bg-[#EFF5FF] text-[#0D3FA8]'
                            : 'border-[#D1DDEE] bg-white text-[#243957] hover:border-[#155EEF]/60'
                        }`}
                      >
                        <span className="text-[1rem] font-bold">
                          {win.label}
                        </span>
                        <span className="tabular-nums text-[0.9rem]">
                          {win.range}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Name & Note */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-2 block text-[1rem] font-semibold text-[#0B1A33]"
                  >
                    Patient Name <span className="font-normal text-[#4A5C75]">(Optional)</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    maxLength={80}
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Ayesha Khan"
                    className="min-h-[52px] w-full rounded-xl border border-[#C2D4EE] bg-white px-4 py-2.5 text-[1.125rem] text-[#0B1A33] placeholder:text-[#6B7E99] focus:border-[#155EEF]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-note"
                    className="mb-2 block text-[1rem] font-semibold text-[#0B1A33]"
                  >
                    Short Note <span className="font-normal text-[#4A5C75]">(Optional)</span>
                  </label>
                  <input
                    id="booking-note"
                    type="text"
                    maxLength={140}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g. First visit"
                    className="min-h-[52px] w-full rounded-xl border border-[#C2D4EE] bg-white px-4 py-2.5 text-[1.125rem] text-[#0B1A33] placeholder:text-[#6B7E99] focus:border-[#155EEF]"
                  />
                </div>
              </div>

              {/* Live Message Preview */}
              <div className="rounded-xl border border-[#D4E1F4] bg-[#F6F9FE] p-4">
                <p className="text-[0.95rem] font-semibold text-[#4A5C75]">
                  WhatsApp Message Preview
                </p>
                <pre className="mt-2 whitespace-pre-wrap break-words font-[family-name:var(--font-sans)] text-[1.06rem] leading-[1.6] text-[#0B1A33]">
                  {generatedMessage}
                </pre>
              </div>

              {/* Primary + Copy Actions */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] flex-1 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#155EEF] px-6 py-3 text-[1.125rem] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(21,94,239,0.55)] transition-colors hover:bg-[#0F4CD1]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Book on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#C2D4EE] bg-white px-5 py-3 text-[1.05rem] font-semibold text-[#0B1A33] transition-colors hover:border-[#155EEF] hover:text-[#155EEF]"
                >
                  {copiedMsg ? (
                    <>
                      <Check className="h-5 w-5 text-[#155EEF]" aria-hidden="true" />
                      Copied Message
                    </>
                  ) : (
                    <>
                      <Copy className="h-5 w-5" aria-hidden="true" />
                      Copy Message
                    </>
                  )}
                </button>
              </div>

              {CLINIC_CONFIG.isPlaceholderNumber && (
                <p className="text-[1rem] leading-[1.55] text-[#4A5C75]">
                  Using placeholder number{' '}
                  <span className="tabular-nums font-semibold text-[#0B1A33]">
                    {CLINIC_CONFIG.phoneDisplay}
                  </span>
                  . Update{' '}
                  <code className="break-all rounded bg-[#EFF5FF] px-1.5 py-0.5 text-[0.95rem] text-[#0D3FA8]">
                    src/data/clinicData.ts
                  </code>{' '}
                  before publishing.
                </p>
              )}
            </div>
          </div>

          {/* Right: Opening Hours Table + Direct Visit Card */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-[#DCE6F5] bg-white">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">
                  Sample opening hours for {CLINIC_CONFIG.name}
                </caption>
                <thead>
                  <tr className="border-b border-[#E5ECF6] bg-[#F8FAFE]">
                    <th
                      scope="col"
                      className="px-4 py-3.5 text-[0.95rem] font-semibold text-[#3B4E6B] sm:px-5"
                    >
                      Opening Hours
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3.5 text-right text-[0.95rem] font-semibold text-[#3B4E6B] sm:px-5"
                    >
                      Sample Timing
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CLINIC_CONFIG.hours.map((row) => {
                    const isToday = row.days.includes(todayDayIndex);
                    return (
                      <tr
                        key={row.label}
                        className={`border-b border-[#EEF3F9] last:border-b-0 ${
                          isToday ? 'bg-[#EFF5FF]/65' : ''
                        }`}
                      >
                        <td className="px-4 py-4 text-[1.05rem] font-medium text-[#0B1A33] sm:px-5 sm:text-[1.125rem]">
                          {row.label}
                          {isToday && (
                            <span className="mt-0.5 block text-[0.9rem] font-bold text-[#1353D8] sm:ml-2 sm:mt-0 sm:inline">
                              Today
                            </span>
                          )}
                        </td>
                        <td className="tabular-nums whitespace-nowrap px-4 py-4 text-right text-[1rem] font-semibold text-[#0B1A33] sm:px-5 sm:text-[1.125rem]">
                          {row.display}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="border-t border-[#EEF3F9] bg-[#F8FAFE] px-4 py-3.5 text-[0.98rem] text-[#4A5C75] sm:px-5">
                Sample timings only — please confirm before travelling.
              </p>
            </div>

            {/* Address & Phone Block */}
            <dl className="divide-y divide-[#E3EAF5] rounded-2xl border border-[#DCE6F5] bg-white px-4 sm:px-5">
              <div className="py-4">
                <dt className="text-[0.95rem] font-semibold text-[#4A5C75]">
                  Street Address (Placeholder)
                </dt>
                <dd className="mt-1 break-words text-[1.125rem] font-semibold text-[#0B1A33]">
                  {CLINIC_CONFIG.addressPlaceholder}
                </dd>
              </div>
              <div className="flex flex-col items-stretch justify-between gap-3 py-4 sm:flex-row sm:items-center">
                <div>
                  <dt className="text-[0.95rem] font-semibold text-[#4A5C75]">
                    Phone / WhatsApp (Placeholder)
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:+${CLINIC_CONFIG.whatsappDigits}`}
                      className="tabular-nums inline-flex min-h-[48px] items-center text-[1.125rem] font-bold text-[#1353D8] hover:underline sm:min-h-0"
                    >
                      {CLINIC_CONFIG.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C7D7EE] bg-[#F8FAFE] px-4 py-2 text-[1rem] font-semibold text-[#0B1A33] hover:border-[#155EEF] hover:text-[#155EEF] sm:w-auto"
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
            </dl>

            {/* Deep-Navy Visit Panel (with white focus rings) */}
            <div className="focus-on-dark rounded-2xl bg-[#0B1A33] p-5 text-white sm:p-7">
              <p className="text-[0.95rem] font-semibold text-[#B9D2FF]">
                Visit the Clinic
              </p>
              <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-[1.38rem] font-bold text-white">
                {CLINIC_CONFIG.name}, Gujranwala
              </h3>
              <p className="mt-2 text-[1.08rem] leading-[1.6] text-[#E4ECF8]">
                Directions point to Gujranwala, Pakistan until a verified street
                address is confirmed.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={CLINIC_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-4 py-2.5 text-[1rem] font-semibold text-[#0B1A33] transition-colors hover:bg-[#EFF5FF]"
                >
                  <MapPin className="h-5 w-5 text-[#1353D8]" aria-hidden="true" />
                  Get Directions
                </a>
                <a
                  href={`tel:+${CLINIC_CONFIG.whatsappDigits}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/40 bg-white/10 px-5 py-2.5 text-[1rem] font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
