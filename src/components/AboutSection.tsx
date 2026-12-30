import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { HERO_IMAGES } from '../data/clinicData';

const STEPS = [
  {
    number: '01',
    title: 'Choose a Service',
    description:
      'Browse General, Dental, or Skin consultations with plain descriptions and clearly labeled sample PKR fees.',
  },
  {
    number: '02',
    title: 'Pick a Preferred Time',
    description:
      'Use our quick booking builder below to select your preferred day, time window, and optional patient note.',
  },
  {
    number: '03',
    title: 'Confirm on WhatsApp',
    description:
      'Tap Book on WhatsApp to send your pre-filled message. The clinic replies directly to confirm the real slot.',
  },
];

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-white py-12 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid w-full max-w-[1260px] items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-[1fr_1.02fr] lg:gap-16">
          <figure className="overflow-hidden rounded-[22px] border border-[#E3EAF5] bg-[#F4F8FF] shadow-[0_20px_50px_-24px_rgba(11,26,51,0.16)] sm:rounded-[26px]">
            {!imgError ? (
              <picture>
                <source srcSet={HERO_IMAGES.about.webp} type="image/webp" />
                <img
                  src={HERO_IMAGES.about.jpg}
                  width={HERO_IMAGES.about.width}
                  height={HERO_IMAGES.about.height}
                  alt="Friendly family doctor speaking with a smiling adult patient across a bright sunlit consultation desk"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              </picture>
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 bg-[#EFF5FF] p-8 text-center">
                <HeartHandshake className="h-12 w-12 text-[#155EEF]" aria-hidden="true" />
                <p className="text-[1.125rem] font-medium text-[#3B4E6B]">
                  Calm, private family consultations
                </p>
              </div>
            )}
          </figure>

          <div>
            <p className="text-[1rem] font-semibold text-[#155EEF]">
              About the Clinic
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-[clamp(1.85rem,5vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1A33]"
            >
              Calm, Respectful Healthcare Under One Roof
            </h2>
            <p className="mt-4 max-w-[54ch] text-[1.125rem] leading-[1.7] text-[#3B4E6B] sm:mt-5">
              Sehat Family Clinic is a neighborhood family practice in
              Gujranwala built around clear listening and straightforward visits.
              Whether you need a routine checkup, oral hygiene guidance, or an
              initial skin assessment, our goal is to make care easy to
              understand for patients of every age.
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-[#DCE6F5] pt-6 sm:grid-cols-3 sm:gap-6 sm:pt-7">
              <div>
                <dt className="font-[family-name:var(--font-display)] text-[1.15rem] font-bold text-[#0B1A33]">
                  Everyday Care
                </dt>
                <dd className="mt-1 text-[1.05rem] leading-[1.55] text-[#3B4E6B]">
                  General, dental, and skin visits together.
                </dd>
              </div>
              <div>
                <dt className="font-[family-name:var(--font-display)] text-[1.15rem] font-bold text-[#0B1A33]">
                  Plain Guidance
                </dt>
                <dd className="mt-1 text-[1.05rem] leading-[1.55] text-[#3B4E6B]">
                  Clear sample fees with no hidden forms.
                </dd>
              </div>
              <div>
                <dt className="font-[family-name:var(--font-display)] text-[1.15rem] font-bold text-[#0B1A33]">
                  Older-Eye Friendly
                </dt>
                <dd className="mt-1 text-[1.05rem] leading-[1.55] text-[#3B4E6B]">
                  Large 18px text and 48px tap targets.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 3-Step Booking Process Strip */}
      <section
        aria-labelledby="how-heading"
        className="border-y border-[#E5ECF6] bg-[#F4F8FF] py-12 sm:py-16"
      >
        <div className="mx-auto w-full max-w-[1260px] px-4 sm:px-8">
          <div className="max-w-[560px]">
            <p className="text-[1rem] font-semibold text-[#155EEF]">
              How It Works
            </p>
            <h2
              id="how-heading"
              className="mt-2 text-[clamp(1.7rem,4.8vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1A33]"
            >
              Three Simple Steps to Plan Your Visit
            </h2>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-7 sm:mt-10 md:grid-cols-3 md:gap-10">
            {STEPS.map((step) => (
              <li
                key={step.number}
                className="border-t-2 border-[#155EEF]/30 pt-5"
              >
                <span className="tabular-nums font-[family-name:var(--font-display)] text-[1.85rem] font-bold text-[#155EEF]">
                  {step.number}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-[1.28rem] font-bold text-[#0B1A33]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[1.125rem] leading-[1.65] text-[#3B4E6B]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
