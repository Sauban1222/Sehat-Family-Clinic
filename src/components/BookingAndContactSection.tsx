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
      `I would like to request an appointment for ${activeService.name} (${activeService.fee} sample fee).`,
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
        <div className="max-w-[600px]">
          <p className="text-[0.86rem] font-semibold text-[#155EEF] sm:text-[0.88rem]">
            Appointments &amp; Location
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-[clamp(1.75rem,5vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1A33]"
          >
            Prepare Your Request &amp; Plan Your Visit
          </h2>
          <p className="mt-3 text-[0.98rem] leading-[1.6] text-[#4A5C75] sm:text-[1.03rem]">
            Build a clear WhatsApp appointment request in seconds, or copy the
            message to send from any phone.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
          {/* Left: Interactive WhatsApp Appointment Message Builder */}
          <div
            id="book"
            className={`scroll-mt-20 rounded-[22px] border bg-white p-4 shadow-[0_18px_44px_-22px_rgba(11,26,51,0.14)] transition-all duration-300 sm:rounded-[26px] sm:p-8 ${
              highlightCard
                ? 'border-[#155EEF] ring-4 ring-[#155EEF]/15'
                : 'border-[#DDE6F4]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EBF0F7] pb-4 sm:pb-5">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-[1.24rem] font-bold text-[#0B1A33] sm:text-[1.35rem]">
                  Quick Appointment Builder
                </h3>
                <p className="mt-0.5 text-[0.88rem] text-[#5A6D87] sm:text-[0.9rem]">
                  Requests are confirmed only after the clinic replies.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetBuilder}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.88rem] font-medium text-[#5A6D87] transition-colors hover:bg-[#F4F8FF] hover:text-[#0B1A33]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="mt-5 space-y-5 sm:mt-6">
              {/* Department Segmented Selector */}
              <div>
                <label className="mb-2 block text-[0.9rem] font-semibold text-[#0B1A33]">
                  1. Department
                </label>
                <div
                  role="group"
                  aria-label="Choose clinic department"
                  className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#F2F6FC] p-1 sm:gap-2 sm:p-1.5"
                >
                  {DEPARTMENTS.map((dept) => {
                    const active = selectedDepartment === dept.id;
                    return (
                      <button
                        key={dept.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onDepartmentChange(dept.id)}
                        className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg px-2 py-2 text-[0.88rem] font-semibold transition-all duration-150 sm:text-[0.92rem] ${
                          active
                            ? 'bg-white text-[#155EEF] shadow-sm'
                            : 'text-[#4A5C75] hover:text-[#0B1A33]'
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
                  className="mb-2 block text-[0.9rem] font-semibold text-[#0B1A33]"
                >
                  2. Consultation Service
                </label>
                <select
                  id="booking-service"
                  value={activeService.id}
                  onChange={(e) => onServiceChange(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-[#CBD8EB] bg-white px-3.5 py-2.5 text-[1rem] font-medium text-[#0B1A33] transition-colors focus:border-[#155EEF] focus:outline-none focus:ring-2 focus:ring-[#155EEF]/20 sm:px-4"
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
                <span className="mb-2 block text-[0.9rem] font-semibold text-[#0B1A33]">
                  3. Preferred Day
                </span>
                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                  {DAY_OPTIONS.map((day) => {
                    const active = preferredDay === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPreferredDay(day)}
                        className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg border px-4 py-2 text-[0.92rem] font-semibold transition-colors ${
                          active
                            ? 'border-[#155EEF] bg-[#155EEF] text-white'
                            : 'border-[#D1DDEE] bg-white text-[#334663] hover:border-[#155EEF] hover:text-[#155EEF]'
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
                <span className="mb-2 block text-[0.9rem] font-semibold text-[#0B1A33]">
                  4. Time Window (Sample Hours)
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {TIME_WINDOWS.map((win) => {
                    const active = timeWindowId === win.id;
                    return (
                      <button
                        key={win.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTimeWindowId(win.id)}
                        className={`flex min-h-[54px] cursor-pointer flex-col items-start justify-center rounded-xl border px-3.5 py-2 text-left transition-colors ${
                          active
                            ? 'border-[#155EEF] bg-[#EFF5FF] text-[#0F4CD1]'
                            : 'border-[#D8E2F0] bg-white text-[#334663] hover:border-[#155EEF]/60'
                        }`}
                      >
                        <span className="text-[0.92rem] font-bold">
                          {win.label}
                        </span>
                        <span className="tabular-nums text-[0.8rem] opacity-80">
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
                    className="mb-1.5 block text-[0.88rem] font-semibold text-[#0B1A33]"
                  >
                    Patient Name <span className="font-normal text-[#6C7F99]">(Optional)</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    maxLength={80}
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Ayesha Khan"
                    className="min-h-[48px] w-full rounded-xl border border-[#CBD8EB] bg-white px-4 py-2 text-[1rem] text-[#0B1A33] placeholder:text-[#899AB3] focus:border-[#155EEF] focus:outline-none focus:ring-2 focus:ring-[#155EEF]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-note"
                    className="mb-1.5 block text-[0.88rem] font-semibold text-[#0B1A33]"
                  >
                    Short Note <span className="font-normal text-[#6C7F99]">(Optional)</span>
                  </label>
                  <input
                    id="booking-note"
                    type="text"
                    maxLength={140}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g. Child checkup, first visit"
                    className="min-h-[48px] w-full rounded-xl border border-[#CBD8EB] bg-white px-4 py-2 text-[1rem] text-[#0B1A33] placeholder:text-[#899AB3] focus:border-[#155EEF] focus:outline-none focus:ring-2 focus:ring-[#155EEF]/20"
                  />
                </div>
              </div>

              {/* Live Message Preview */}
              <div className="rounded-xl border border-[#DCE6F5] bg-[#F6F9FE] p-3.5 sm:p-4">
                <p className="text-[0.78rem] font-semibold text-[#5A6D87]">
                  WhatsApp Message Preview
                </p>
                <pre className="mt-1.5 whitespace-pre-wrap break-words font-[family-name:var(--font-sans)] text-[0.9rem] leading-[1.55] text-[#1D3150]">
                  {generatedMessage}
                </pre>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#155EEF] px-6 py-3 text-[1rem] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(21,94,239,0.55)] transition-colors hover:bg-[#0F4CD1]"
                >
                  <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                  Open in WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#C7D7EE] bg-white px-5 py-3 text-[0.96rem] font-semibold text-[#0B1A33] transition-colors hover:border-[#155EEF] hover:text-[#155EEF]"
                >
                  {copiedMsg ? (
                    <>
                      <Check className="h-4 w-4 text-[#155EEF]" aria-hidden="true" />
                      Copied Message
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Message
                    </>
                  )}
                </button>
              </div>

              {CLINIC_CONFIG.isPlaceholderNumber && (
                <p className="text-[0.83rem] leading-[1.5] text-[#5A6D87] sm:text-[0.84rem]">
                  Currently configured with the placeholder number{' '}
                  <span className="tabular-nums font-medium">
                    {CLINIC_CONFIG.phoneDisplay}
                  </span>
                  . Update <code className="break-all rounded bg-[#EFF5FF] px-1.5 py-0.5 text-[0.8rem] text-[#0F4CD1]">src/data/clinicData.ts</code> before publishing.
                </p>
              )}
            </div>
          </div>

          {/* Right: Opening Hours Table + Direct Visit Card */}
          <div className="space-y-5 sm:space-y-6">
            <div className="overflow-hidden rounded-2xl border border-[#DDE6F4] bg-white">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">
                  Sample opening hours for {CLINIC_CONFIG.name}
                </caption>
                <thead>
                  <tr className="border-b border-[#E5ECF6] bg-[#F8FAFE]">
                    <th
                      scope="col"
                      className="px-4 py-3 text-[0.8rem] font-semibold text-[#4A5C75] sm:px-5 sm:py-3.5 sm:text-[0.82rem]"
                    >
                      Opening Hours
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-right text-[0.8rem] font-semibold text-[#4A5C75] sm:px-5 sm:py-3.5 sm:text-[0.82rem]"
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
                          isToday ? 'bg-[#EFF5FF]/55' : ''
                        }`}
                      >
                        <td className="px-4 py-3.5 text-[0.92rem] font-medium text-[#0B1A33] sm:px-5 sm:py-4 sm:text-[0.96rem]">
                          {row.label}
                          {isToday && (
                            <span className="mt-0.5 block text-[0.78rem] font-semibold text-[#155EEF] sm:ml-2 sm:mt-0 sm:inline sm:text-[0.8rem]">
                              Today
                            </span>
                          )}
                        </td>
                        <td className="tabular-nums whitespace-nowrap px-4 py-3.5 text-right text-[0.9rem] font-semibold text-[#0B1A33] sm:px-5 sm:py-4 sm:text-[0.96rem]">
                          {row.display}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="border-t border-[#EEF3F9] bg-[#F8FAFE] px-4 py-3 text-[0.82rem] text-[#5A6D87] sm:px-5 sm:text-[0.83rem]">
                Sample timings only — please confirm before travelling.
              </p>
            </div>

            {/* Address & Phone Block */}
            <dl className="divide-y divide-[#E3EAF5] rounded-2xl border border-[#DDE6F4] bg-white px-4 sm:px-5">
              <div className="py-4">
                <dt className="text-[0.8rem] font-semibold text-[#5A6D87]">
                  Street Address (Placeholder)
                </dt>
                <dd className="mt-1 break-words text-[0.98rem] font-semibold text-[#0B1A33] sm:text-[1rem]">
                  {CLINIC_CONFIG.addressPlaceholder}
                </dd>
              </div>
              <div className="flex flex-col items-stretch justify-between gap-3 py-4 sm:flex-row sm:items-center">
                <div>
                  <dt className="text-[0.8rem] font-semibold text-[#5A6D87]">
                    Phone / WhatsApp (Placeholder)
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:+${CLINIC_CONFIG.whatsappDigits}`}
                      className="tabular-nums text-[1rem] font-semibold text-[#155EEF] hover:underline"
                    >
                      {CLINIC_CONFIG.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#D4DFEE] bg-[#F8FAFE] px-3.5 py-2 text-[0.86rem] font-semibold text-[#1E3354] hover:border-[#155EEF] hover:text-[#155EEF] sm:min-h-[38px] sm:w-auto sm:py-1.5 sm:text-[0.84rem]"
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
            </dl>

            {/* Crisp Deep-Navy Visit Panel */}
            <div className="rounded-2xl bg-[#0B1A33] p-5 text-white sm:p-7">
              <p className="text-[0.82rem] font-semibold text-[#8FB5FF]">
                Visit the Clinic
              </p>
              <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-[1.28rem] font-bold text-white sm:text-[1.35rem]">
                {CLINIC_CONFIG.name}, Gujranwala
              </h3>
              <p className="mt-2 text-[0.94rem] leading-[1.6] text-[#CBD7EB] sm:text-[0.95rem]">
                Directions point to Gujranwala, Pakistan until a verified street
                address is confirmed.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={CLINIC_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-4 py-2.5 text-[0.95rem] font-semibold text-[#0B1A33] transition-colors hover:bg-[#EFF5FF] sm:min-h-[46px] sm:text-[0.93rem]"
                >
                  <MapPin className="h-4 w-4 text-[#155EEF]" aria-hidden="true" />
                  Get Directions
                </a>
                <a
                  href={`tel:+${CLINIC_CONFIG.whatsappDigits}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/20 sm:min-h-[46px] sm:text-[0.93rem]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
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
