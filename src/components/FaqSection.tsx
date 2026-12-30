import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/clinicData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-white py-12 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1260px] gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div>
          <p className="text-[1rem] font-semibold text-[#155EEF]">
            Helpful Details
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-[clamp(1.75rem,4.8vw,2.45rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[#0B1A33]"
          >
            Common Questions Before Visiting
          </h2>
          <p className="mt-3 max-w-[40ch] text-[1.125rem] leading-[1.65] text-[#3B4E6B]">
            Clear answers about sample fees, WhatsApp appointment requests, and
            preparing for a family consultation.
          </p>
        </div>

        <div className="divide-y divide-[#DCE6F5] border-y border-[#DCE6F5]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-[1.125rem] font-semibold leading-snug text-[#0B1A33] transition-colors hover:text-[#155EEF] sm:py-5"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-6 w-6 shrink-0 text-[#155EEF] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-5 pr-2 text-[1.125rem] leading-[1.68] text-[#3B4E6B] sm:pr-8"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
