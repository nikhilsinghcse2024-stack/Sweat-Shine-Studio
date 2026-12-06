export type ClassCategory = 'Yoga' | 'Aerobics' | 'Foundations' | 'Flow';

export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday';

export type BillingCycle = 'monthly' | 'quarterly' | 'halfYearly';

export interface PracticePillar {
  number: string;
  title: string;
  emphasis: string;
  description: string;
  highlights: string[];
  doodle: 'lotus' | 'sun' | 'leaf';
}

export interface StudioClass {
  id: string;
  name: string;
  category: ClassCategory;
  bookingInterest: 'Yoga' | 'Aerobics' | 'Yoga + Aerobics' | 'Not sure yet';
  level: string;
  duration: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
  summary: string;
  benefits: string[];
  image: string;
  imageAlt: string;
}

export interface TimetableSlot {
  id: string;
  day: DayOfWeek;
  time: string;
  period: 'Morning' | 'Evening';
  className: string;
  category: ClassCategory;
  bookingInterest: 'Yoga' | 'Aerobics' | 'Yoga + Aerobics' | 'Not sure yet';
  level: string;
  instructor: string;
  duration: string;
  isPlaceholder: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  popular?: boolean;
  isPlaceholderPricing: boolean;
  prices: Record<BillingCycle, { display: string; periodLabel: string; savingsNote?: string }>;
  features: string[];
  ctaLabel: string;
  bookingInterest: 'Yoga' | 'Aerobics' | 'Yoga + Aerobics' | 'Not sure yet';
}

export interface GoogleReview {
  id: string;
  quote: string;
  reviewerName: string; // TODO: Owner to replace with actual reviewer names from Google
  sourceLabel: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspect: 'tall' | 'wide' | 'square';
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholder?: boolean;
}

export interface BookingPrefill {
  interest?: 'Yoga' | 'Aerobics' | 'Yoga + Aerobics' | 'Not sure yet';
  preferredBatch?: 'Morning' | 'Evening';
  experience?: 'Beginner' | 'Some experience' | 'Regular';
  message?: string;
  contextLabel?: string;
}
