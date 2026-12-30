export type DepartmentId = 'general' | 'dental' | 'skin';
export type FilterId = 'all' | DepartmentId;

export interface ResponsiveImage {
  webp: string;
  jpg: string;
  width: number;
  height: number;
}

export interface ClinicService {
  id: string;
  name: string;
  category: DepartmentId;
  categoryLabel: string;
  fee: string;
  feeAmount: number;
  description: string;
}

export interface DepartmentInfo {
  id: DepartmentId;
  name: string;
  shortName: string;
  tagline: string;
  image: ResponsiveImage;
  imageAlt: string;
  practitionerPlaceholder: string;
  practitionerBio: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_CONFIG = {
  name: 'Sehat Family Clinic',
  city: 'Gujranwala, Pakistan',
  addressPlaceholder: '[Street Address Placeholder, Gujranwala]',
  whatsappDigits: '923000000000',
  phoneDisplay: '+92 300 0000000',
  isPlaceholderNumber: true,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gujranwala%2C+Pakistan',
  hours: [
    {
      label: 'Monday – Saturday',
      days: [1, 2, 3, 4, 5, 6],
      openHour: 9,
      closeHour: 21,
      display: '9:00 AM – 9:00 PM',
    },
    {
      label: 'Sunday',
      days: [0],
      openHour: 10,
      closeHour: 14,
      display: '10:00 AM – 2:00 PM',
    },
  ],
};

export const HERO_IMAGES: {
  team: ResponsiveImage;
  about: ResponsiveImage;
} = {
  team: {
    webp: '/images/hero-team.webp',
    jpg: '/images/hero-team.jpg',
    width: 1080,
    height: 806,
  },
  about: {
    webp: '/images/clinic-about.webp',
    jpg: '/images/clinic-about.jpg',
    width: 920,
    height: 687,
  },
};

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    id: 'general',
    name: 'General Healthcare',
    shortName: 'General',
    tagline:
      'Everyday consultations, routine checkups, blood pressure checks, and child care.',
    image: {
      webp: '/images/dept-general.webp',
      jpg: '/images/dept-general.jpg',
      width: 760,
      height: 567,
    },
    imageAlt:
      'Modern general medicine consultation desk with navy stethoscope and digital blood pressure monitor',
    practitionerPlaceholder: '[General Practitioner Name]',
    practitionerBio:
      'Placeholder awaiting verified doctor name, registration details, and consultation timings for family and child visits.',
  },
  {
    id: 'dental',
    name: 'Dental Care',
    shortName: 'Dental',
    tagline:
      'Calm oral examinations, gum guidance, and gentle routine teeth cleaning.',
    image: {
      webp: '/images/dept-dental.webp',
      jpg: '/images/dept-dental.jpg',
      width: 760,
      height: 567,
    },
    imageAlt:
      'Spotless modern dental care suite with ivory chair, oak cabinetry, and soft daylight',
    practitionerPlaceholder: '[Dental Practitioner Name]',
    practitionerBio:
      'Placeholder awaiting verified dentist name, registration details, and schedule for exams and teeth cleaning.',
  },
  {
    id: 'skin',
    name: 'Skin Care',
    shortName: 'Skin',
    tagline:
      'Private, respectful consultations and routine assessments for common skin concerns.',
    image: {
      webp: '/images/dept-skin.webp',
      jpg: '/images/dept-skin.jpg',
      width: 760,
      height: 567,
    },
    imageAlt:
      'Minimalist frosted and white skincare bottles arranged on marble beside a clinical mirror',
    practitionerPlaceholder: '[Skin Practitioner Name]',
    practitionerBio:
      'Placeholder awaiting verified skin practitioner name, qualifications, and consultation hours.',
  },
];

export const SERVICES: ClinicService[] = [
  {
    id: 'general-consultation',
    name: 'General Consultation',
    category: 'general',
    categoryLabel: 'General',
    fee: 'PKR 1,000',
    feeAmount: 1000,
    description:
      'Everyday medical consultation for common health concerns and general wellbeing.',
  },
  {
    id: 'family-checkup',
    name: 'Family Checkup',
    category: 'general',
    categoryLabel: 'General',
    fee: 'PKR 1,500',
    feeAmount: 1500,
    description:
      'Routine health assessment and practical preventive care guidance for adults and families.',
  },
  {
    id: 'blood-pressure-check',
    name: 'Blood Pressure Check',
    category: 'general',
    categoryLabel: 'General',
    fee: 'PKR 300',
    feeAmount: 300,
    description:
      'Simple blood pressure measurement accompanied by basic everyday health guidance.',
  },
  {
    id: 'child-consultation',
    name: 'Child Consultation',
    category: 'general',
    categoryLabel: 'General',
    fee: 'PKR 1,200',
    feeAmount: 1200,
    description:
      'Calm, attentive general healthcare consultation tailored for younger patients.',
  },
  {
    id: 'dental-consultation',
    name: 'Dental Consultation',
    category: 'dental',
    categoryLabel: 'Dental',
    fee: 'PKR 800',
    feeAmount: 800,
    description:
      'Initial oral examination and clear guidance for maintaining healthy teeth and gums.',
  },
  {
    id: 'teeth-cleaning',
    name: 'Teeth Cleaning',
    category: 'dental',
    categoryLabel: 'Dental',
    fee: 'PKR 2,000',
    feeAmount: 2000,
    description:
      'Gentle routine teeth cleaning and everyday oral hygiene support.',
  },
  {
    id: 'skin-consultation',
    name: 'Skin Consultation',
    category: 'skin',
    categoryLabel: 'Skin',
    fee: 'PKR 1,200',
    feeAmount: 1200,
    description:
      'Respectful, private consultation for common everyday skin concerns.',
  },
  {
    id: 'basic-skin-assessment',
    name: 'Basic Skin Assessment',
    category: 'skin',
    categoryLabel: 'Skin',
    fee: 'PKR 1,500',
    feeAmount: 1500,
    description:
      'Initial skin evaluation and clear guidance on appropriate routine care.',
  },
];

export const TIME_WINDOWS = [
  { id: 'morning', label: 'Morning', range: '9:00 AM – 1:00 PM' },
  { id: 'afternoon', label: 'Afternoon', range: '1:00 PM – 5:00 PM' },
  { id: 'evening', label: 'Evening', range: '5:00 PM – 9:00 PM' },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'fees',
    question: 'Are the PKR fees listed on this page final?',
    answer:
      'No — all service fees shown right now are unverified demonstration samples. Please confirm current consultation and procedure fees directly with the clinic over WhatsApp or phone before visiting.',
  },
  {
    id: 'confirm',
    question: 'Does sending a WhatsApp message confirm my appointment?',
    answer:
      'Sending a message submits a consultation request directly to the clinic. Your slot is only confirmed once the clinic replies with an available time and current fee.',
  },
  {
    id: 'walkin',
    question: 'Can families visit without booking ahead?',
    answer:
      'Quick visits such as blood pressure checks are typically easiest to accommodate, though messaging first helps avoid waiting and confirms whether your preferred doctor is available.',
  },
  {
    id: 'bring',
    question: 'What should I bring to my consultation?',
    answer:
      'Bringing a list of any current medications, previous prescriptions, or recent test reports helps the practitioner understand your concerns more clearly during your visit.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getClinicTodayStatus(): {
  isOpen: boolean;
  label: string;
  todayHours: string;
  scheduleLabel: string;
} {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;
  const schedule = day === 0 ? CLINIC_CONFIG.hours[1] : CLINIC_CONFIG.hours[0];
  const isOpen = hour >= schedule.openHour && hour < schedule.closeHour;

  return {
    isOpen,
    label: isOpen ? 'Sample Hours: Open Now' : 'Sample Hours: Closed Now',
    todayHours: schedule.display,
    scheduleLabel: day === 0 ? 'Sunday' : 'Mon – Sat',
  };
}
