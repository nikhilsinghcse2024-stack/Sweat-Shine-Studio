import type {
  PracticePillar,
  StudioClass,
  TimetableSlot,
  MembershipPlan,
  GoogleReview,
  GalleryItem,
  FaqItem,
  DayOfWeek,
} from '../types/site';

/**
 * SWEAT AND SHINE FITNESS STUDIO — SINGLE SOURCE OF TRUTH
 *
 * Owner editing guide:
 * Update studio text, timings, prices, reviews, links, and photos right here.
 * Search for "PLACEHOLDER" or "TODO" in this file to find every item that should
 * be confirmed or replaced before going live.
 */
export const siteConfig = {
  brand: {
    name: 'Sweat and Shine Fitness Studio',
    shortName: 'Sweat and Shine',
    alternateName: 'Sweat N Shine Yoga Centre',
    descriptor: 'Yoga & Aerobics Studio',
    locationTag: 'Yoga & Aerobics Studio, Agra',
    tagline: 'Calm structure. Joyful movement. Everyday consistency.',
  },

  announcement: {
    enabled: true,
    // PLACEHOLDER: Replace with your current studio offer or set enabled: false to hide
    text: 'Free trial class available this week',
    ctaText: 'Book Free Trial',
  },

  contact: {
    phoneDisplay: '+91 82189 86124',
    phoneHref: 'tel:+918218986124',
    whatsappNumber: '918218986124',
    whatsappDefaultMessage:
      'Namaste! I would like to know more about classes and book a free trial at Sweat and Shine Fitness Studio, Nagla Laturi, Agra.',
    addressLine1: '132, Defence Estate, Phase 2',
    addressLine2: 'Nagla Laturi, Agra, Uttar Pradesh 282001',
    fullAddress: '132, Defence Estate, Phase 2, Nagla Laturi, Agra, Uttar Pradesh 282001',
    googleMapsQuery: '132, Defence Estate, Phase 2, Nagla Laturi, Agra, Uttar Pradesh 282001',
    // PLACEHOLDER: Replace with your exact Google Business Profile / Maps URL
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=132+Defence+Estate+Phase+2+Nagla+Laturi+Agra+Uttar+Pradesh+282001',
    // PLACEHOLDER: Replace with your real Google Reviews page URL
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sweat+and+Shine+Fitness+Studio+Nagla+Laturi+Agra',
    // PLACEHOLDER: Replace with your official Instagram profile URL
    instagramUrl: 'https://instagram.com/sweatandshineagra',
    instagramHandle: '@sweatandshineagra (placeholder)',
  },

  hours: {
    timezone: 'Asia/Kolkata',
    openHour: 7, // 7:00 AM
    closeHour: 20, // 8:00 PM
    summary: 'Monday to Saturday, 7:00 AM – 8:00 PM · Sunday Closed',
    scheduleTable: [
      { day: 'Monday', hours: '7:00 AM – 8:00 PM', isOpen: true },
      { day: 'Tuesday', hours: '7:00 AM – 8:00 PM', isOpen: true },
      { day: 'Wednesday', hours: '7:00 AM – 8:00 PM', isOpen: true },
      { day: 'Thursday', hours: '7:00 AM – 8:00 PM', isOpen: true },
      { day: 'Friday', hours: '7:00 AM – 8:00 PM', isOpen: true },
      { day: 'Saturday', hours: '7:00 AM – 8:00 PM', isOpen: true },
      { day: 'Sunday', hours: 'Closed', isOpen: false },
    ],
  },

  rating: {
    score: 4.9,
    reviewCount: 26,
    label: 'Google Rating',
    reviewsLabel: 'Reviews',
  },

  navigation: [
    { label: 'Practice', href: '#practice' },
    { label: 'Classes', href: '#classes' },
    { label: 'Find My Practice', href: '#practice-finder' },
    { label: 'Plans', href: '#plans' },
    { label: 'Visit', href: '#location' },
  ],

  hero: {
    locationLabel: 'Nagla Laturi, Agra',
    eyebrow: 'Yoga & Aerobics Studio',
    headlinePrefix: 'Move',
    headlineItalic: 'gently.',
    headlineSuffix: 'Grow stronger.',
    subtext:
      'A friendly, peaceful space in Defence Estate, Phase 2 where structured yoga asanas, energizing aerobics, and fresh weekly routines help you build flexibility, calm, and everyday consistency.',
    primaryCta: 'Book a Free Trial Class',
    secondaryCta: 'Chat on WhatsApp',
    // PLACEHOLDER PHOTO: Swap with real sunlit studio photograph
    image: '/src/assets/images/hero_studio_sanctuary_1796555102018.jpg',
    imageAlt:
      'Sunlit yoga and aerobics studio interior with sage mats, warm wooden flooring, and natural morning light',
  },

  practiceSection: {
    eyebrow: 'Our Practice',
    heading: 'Thoughtful sessions designed for body and',
    headingItalic: 'peace of mind.',
    intro:
      'Members describe Sweat and Shine Fitness Studio (also fondly called Sweat N Shine Yoga Centre) as a comfortable, encouraging sanctuary where staying consistent feels natural.',
    pillars: [
      {
        number: '01',
        title: 'Yoga',
        emphasis: 'Asanas, flexibility & calm',
        description:
          'Guided sessions blending a rich variety of yoga asanas and mindful breathing to build flexibility, steadiness, and quiet peace of mind.',
        highlights: [
          'Variety of traditional and flowing asanas',
          'Steady improvement in flexibility & posture',
          'Peaceful, unhurried atmosphere',
        ],
        doodle: 'lotus',
      },
      {
        number: '02',
        title: 'Aerobics',
        emphasis: 'Energy, stamina & joy',
        description:
          'Uplifting rhythmic aerobics sessions that keep fitness genuinely enjoyable — building stamina, heart health, and positive daily energy.',
        highlights: [
          'Enjoyable, high-spirit group sessions',
          'Balanced blend of cardio movement & tone',
          'Comfortable pace for everyday consistency',
        ],
        doodle: 'sun',
      },
      {
        number: '03',
        title: 'Fresh Weekly Routines',
        emphasis: 'Creative strategies every week',
        description:
          'No monotonous repetition. Every week introduces fresh, creative routines thoughtfully structured to support holistic mind-and-body balance.',
        highlights: [
          'New creative routines introduced weekly',
          'Structured progression that keeps you motivated',
          'Built to help you stay consistent long-term',
        ],
        doodle: 'leaf',
      },
    ] as PracticePillar[],
  },

  classesSection: {
    eyebrow: 'Classes & Sessions',
    heading: 'Find the rhythm that fits your',
    headingItalic: 'week.',
    intro:
      'Whether you come for calm yoga asanas, energetic aerobics, or a balanced mix of both, every session is structured and welcoming.',
    scheduleButtonLabel: 'View Class Schedule',
    classes: [
      {
        id: 'yoga-asanas',
        name: 'Yoga Asanas & Mindful Balance',
        category: 'Yoga',
        bookingInterest: 'Yoga',
        level: 'All levels welcome',
        duration: 'Duration to be confirmed',
        summary:
          'Structured daily practice combining a thoughtful variety of yoga asanas, gentle stretching, and calm breathwork to nurture flexibility and peace of mind.',
        benefits: [
          'Improves overall flexibility and posture',
          'Calms the mind in a peaceful studio atmosphere',
          'Encouraging step-by-step guidance every day',
        ],
        image: '/src/assets/images/class_yoga_asanas_1796555103674.jpg',
        imageAlt: 'Small group practicing guided yoga asanas on sage mats in a sunlit studio',
      },
      {
        id: 'aerobics-energy',
        name: 'Energizing Aerobics',
        category: 'Aerobics',
        bookingInterest: 'Aerobics',
        level: 'All levels welcome',
        duration: 'Duration to be confirmed',
        summary:
          'Enjoyable, uplifting aerobics sessions paired with fresh weekly choreography to build stamina, stay active, and make movement the best part of your day.',
        benefits: [
          'Boosts daily energy and stamina',
          'Creative new routines every week keep classes engaging',
          'Friendly, comfortable group environment',
        ],
        image: '/src/assets/images/class_aerobics_session_1796555103976.jpg',
        imageAlt: 'Joyful group participating in an energizing daytime aerobics session',
      },
      {
        id: 'beginner-foundations',
        name: 'Beginner Foundations',
        category: 'Foundations',
        bookingInterest: 'Yoga',
        level: 'Beginner friendly',
        duration: 'Duration to be confirmed',
        isPlaceholder: true,
        placeholderNote: 'Class format to be confirmed with the studio',
        summary:
          'A gentle, unhurried entry into core yoga postures, comfortable breathing, and low-impact mobility — ideal if you are starting fresh or returning after a break.',
        benefits: [
          'Unhurried introduction to foundational postures',
          'Builds comfort and confidence at your own pace',
          'Helps establish a sustainable weekly routine',
        ],
        image: '/src/assets/images/studio_props_still_life_1796555104368.jpg',
        imageAlt: 'Neatly rolled sage and sand yoga mats with cork blocks in natural morning light',
      },
      {
        id: 'weekend-flow',
        name: 'Weekend Mind-Body Flow',
        category: 'Flow',
        bookingInterest: 'Yoga + Aerobics',
        level: 'All levels welcome',
        duration: 'Duration to be confirmed',
        isPlaceholder: true,
        placeholderNote: 'Class format to be confirmed with the studio',
        summary:
          'A refreshing Saturday blend of mindful stretching, active movement, and restorative breathing designed to unwind the week and reset your energy.',
        benefits: [
          'Combines active mobility with calming release',
          'Releases weekday stiffness and mental fatigue',
          'Refreshes focus before the Sunday rest day',
        ],
        image: '/src/assets/images/studio_mindful_breathing_1796555105054.jpg',
        imageAlt: 'Mindful seated breathing practice beside sunlit linen curtains',
      },
    ] as StudioClass[],
  },

  timetable: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as DayOfWeek[],
    placeholderDisclaimer:
      'Sample batch timings shown within real studio hours (Mon–Sat, 7:00 AM – 8:00 PM). Exact batch timings to be confirmed with the studio upon booking.',
    // PLACEHOLDER TIMETABLE: Replace with your exact morning and evening batch slots
    slots: [
      {
        id: 'mon-1',
        day: 'Monday',
        time: '7:00 AM – 8:00 AM (TBC)',
        period: 'Morning',
        className: 'Morning Yoga Asanas',
        category: 'Yoga',
        bookingInterest: 'Yoga',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'mon-2',
        day: 'Monday',
        time: '8:30 AM – 9:30 AM (TBC)',
        period: 'Morning',
        className: 'Energizing Aerobics',
        category: 'Aerobics',
        bookingInterest: 'Aerobics',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'mon-3',
        day: 'Monday',
        time: '5:30 PM – 6:30 PM (TBC)',
        period: 'Evening',
        className: 'Evening Yoga & Flexibility',
        category: 'Yoga',
        bookingInterest: 'Yoga',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'mon-4',
        day: 'Monday',
        time: '6:45 PM – 7:45 PM (TBC)',
        period: 'Evening',
        className: 'Evening Aerobics & Tone',
        category: 'Aerobics',
        bookingInterest: 'Aerobics',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'tue-1',
        day: 'Tuesday',
        time: '7:00 AM – 8:00 AM (TBC)',
        period: 'Morning',
        className: 'Yoga & Breath Balance',
        category: 'Yoga',
        bookingInterest: 'Yoga',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'tue-2',
        day: 'Tuesday',
        time: '9:30 AM – 10:30 AM (TBC)',
        period: 'Morning',
        className: 'Beginner Foundations (TBC)',
        category: 'Foundations',
        bookingInterest: 'Yoga',
        level: 'Beginner',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'tue-3',
        day: 'Tuesday',
        time: '5:30 PM – 6:30 PM (TBC)',
        period: 'Evening',
        className: 'Energizing Aerobics',
        category: 'Aerobics',
        bookingInterest: 'Aerobics',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'wed-1',
        day: 'Wednesday',
        time: '7:00 AM – 8:00 AM (TBC)',
        period: 'Morning',
        className: 'Yoga Asanas & Flexibility',
        category: 'Yoga',
        bookingInterest: 'Yoga',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'wed-2',
        day: 'Wednesday',
        time: '8:30 AM – 9:30 AM (TBC)',
        period: 'Morning',
        className: 'Creative Weekly Aerobics',
        category: 'Aerobics',
        bookingInterest: 'Aerobics',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'wed-3',
        day: 'Wednesday',
        time: '6:00 PM – 7:00 PM (TBC)',
        period: 'Evening',
        className: 'Evening Calm Yoga',
        category: 'Yoga',
        bookingInterest: 'Yoga',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'thu-1',
        day: 'Thursday',
        time: '7:00 AM – 8:00 AM (TBC)',
        period: 'Morning',
        className: 'Morning Yoga Asanas',
        category: 'Yoga',
        bookingInterest: 'Yoga',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'thu-2',
        day: 'Thursday',
        time: '9:30 AM – 10:30 AM (TBC)',
        period: 'Morning',
        className: 'Beginner Foundations (TBC)',
        category: 'Foundations',
        bookingInterest: 'Yoga',
        level: 'Beginner',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'thu-3',
        day: 'Thursday',
        time: '5:30 PM – 6:30 PM (TBC)',
        period: 'Evening',
        className: 'Energizing Aerobics',
        category: 'Aerobics',
        bookingInterest: 'Aerobics',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'fri-1',
        day: 'Friday',
        time: '7:00 AM – 8:00 AM (TBC)',
        period: 'Morning',
        className: 'Holistic Yoga Flow',
        category: 'Yoga',
        bookingInterest: 'Yoga',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'fri-2',
        day: 'Friday',
        time: '8:30 AM – 9:30 AM (TBC)',
        period: 'Morning',
        className: 'Rhythmic Aerobics',
        category: 'Aerobics',
        bookingInterest: 'Aerobics',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'fri-3',
        day: 'Friday',
        time: '6:00 PM – 7:00 PM (TBC)',
        period: 'Evening',
        className: 'Evening Yoga & Unwind',
        category: 'Yoga',
        bookingInterest: 'Yoga',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'sat-1',
        day: 'Saturday',
        time: '7:30 AM – 8:30 AM (TBC)',
        period: 'Morning',
        className: 'Weekend Mind-Body Flow (TBC)',
        category: 'Flow',
        bookingInterest: 'Yoga + Aerobics',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
      {
        id: 'sat-2',
        day: 'Saturday',
        time: '5:30 PM – 6:30 PM (TBC)',
        period: 'Evening',
        className: 'Saturday Stretch & Calm (TBC)',
        category: 'Flow',
        bookingInterest: 'Yoga',
        level: 'All Levels',
        instructor: "Ruby Ma'am",
        duration: '60 min (TBC)',
        isPlaceholder: true,
      },
    ] as TimetableSlot[],
  },

  instructor: {
    eyebrow: 'Meet Your Instructor',
    name: "Ruby Ma'am",
    role: 'Lead Yoga & Aerobics Instructor',
    // PLACEHOLDER PHOTO: Replace with Ruby Ma'am's real studio portrait
    image: '/src/assets/images/instructor_ruby_portrait_1796555102626.jpg',
    imageAlt: "Placeholder portrait for Ruby Ma'am, lead yoga and aerobics instructor",
    photoPlaceholderNote: 'Placeholder photo — to be replaced with Ruby Ma’am’s real photograph.',
    // PLACEHOLDER BIO: Owner must confirm background, training, and personal story
    bioConfirmedNote:
      'Members consistently highlight Ruby Ma’am’s uplifting energy, structured sessions, gentle encouragement, and the creative new strategies she brings every week for holistic mind-and-body balance.',
    bioPlaceholder:
      '[Placeholder bio — to be confirmed with the studio] Add Ruby Ma’am’s personal teaching philosophy, background, and what she loves most about guiding the Nagla Laturi community here.',
    qualities: [
      'Inspiring daily energy & warm presence',
      'Structured, easy-to-follow sessions',
      'Gentle encouragement for every body',
      'Creative weekly routines for mind & body balance',
    ],
    ctaLabel: "Book with Ruby Ma'am",
  },

  memberships: {
    eyebrow: 'Membership Plans',
    heading: 'Simple plans built for',
    headingItalic: 'consistency.',
    intro:
      'Start with a complimentary trial session to feel the atmosphere in person, then choose a rhythm that suits your routine.',
    placeholderPricingNote:
      'Prices shown below are placeholders (₹X,XXX). Please confirm current membership fees and batch availability directly with the studio.',
    trialBanner: {
      title: 'Unsure where to begin? Start with a free trial class.',
      subtitle:
        'Experience our peaceful studio space, meet Ruby Ma’am, and try a structured session before choosing any plan.',
      ctaLabel: 'Book Your Free Trial',
    },
    plans: [
      {
        id: 'yoga-calm',
        name: 'Yoga Practice',
        tagline: 'For flexibility, calm focus & steady daily posture',
        isPlaceholderPricing: true,
        bookingInterest: 'Yoga',
        prices: {
          monthly: { display: '₹X,XXX', periodLabel: 'per month (placeholder)' },
          quarterly: {
            display: '₹X,XXX',
            periodLabel: 'per 3 months (placeholder)',
            savingsNote: 'Quarterly savings — to be confirmed',
          },
          halfYearly: {
            display: '₹X,XXX',
            periodLabel: 'per 6 months (placeholder)',
            savingsNote: 'Half-yearly value — to be confirmed',
          },
        },
        features: [
          'Structured yoga asana sessions (Mon–Sat)',
          'Breathing & mindfulness focus',
          'Weekly routine variety',
          'Batch flexibility — to be confirmed with studio',
        ],
        ctaLabel: 'Enquire for Yoga Plan',
      },
      {
        id: 'yoga-aerobics-complete',
        name: 'Yoga + Aerobics Complete',
        tagline: 'Holistic mind-and-body balance with creative weekly sessions',
        popular: true,
        isPlaceholderPricing: true,
        bookingInterest: 'Yoga + Aerobics',
        prices: {
          monthly: { display: '₹X,XXX', periodLabel: 'per month (placeholder)' },
          quarterly: {
            display: '₹X,XXX',
            periodLabel: 'per 3 months (placeholder)',
            savingsNote: 'Quarterly savings — to be confirmed',
          },
          halfYearly: {
            display: '₹X,XXX',
            periodLabel: 'per 6 months (placeholder)',
            savingsNote: 'Half-yearly value — to be confirmed',
          },
        },
        features: [
          'Full access to both Yoga & Aerobics sessions',
          'Fresh creative weekly routines led by Ruby Ma’am',
          'Morning or evening batch choice (Mon–Sat)',
          'Personal guidance during your starter week',
        ],
        ctaLabel: 'Book Free Trial for This Plan',
      },
      {
        id: 'aerobics-energy',
        name: 'Aerobics & Active Energy',
        tagline: 'For stamina, uplifting cardio & joyful movement',
        isPlaceholderPricing: true,
        bookingInterest: 'Aerobics',
        prices: {
          monthly: { display: '₹X,XXX', periodLabel: 'per month (placeholder)' },
          quarterly: {
            display: '₹X,XXX',
            periodLabel: 'per 3 months (placeholder)',
            savingsNote: 'Quarterly savings — to be confirmed',
          },
          halfYearly: {
            display: '₹X,XXX',
            periodLabel: 'per 6 months (placeholder)',
            savingsNote: 'Half-yearly value — to be confirmed',
          },
        },
        features: [
          'Structured energizing aerobics sessions (Mon–Sat)',
          'New creative routines every week',
          'Supportive, comfortable group environment',
          'Batch timings — to be confirmed with studio',
        ],
        ctaLabel: 'Enquire for Aerobics Plan',
      },
    ] as MembershipPlan[],
  },

  reviewsSection: {
    eyebrow: 'Member Stories',
    heading: 'Words from our',
    headingItalic: 'community.',
    readAllLabel: 'Read all 26 reviews on Google',
    // REAL GOOGLE REVIEWS — Kept exact & unedited.
    // TODO: Replace `reviewerName: 'Google Reviewer'` with real reviewer names from your Google Business Profile.
    reviews: [
      {
        id: 'rev-1',
        quote:
          "Joining this yoga center has been life-changing for me. Ruby Ma'am is truly inspiring; her energy, structured sessions, and gentle encouragement keep you motivated every single day. My flexibility and peace of mind have improved tremendously under her guidance. Highly recommended!",
        reviewerName: 'Google Reviewer', // TODO: Add reviewer name from Google
        sourceLabel: 'Google Review',
        rating: 5,
      },
      {
        id: 'rev-2',
        quote:
          'Really nice experience at Sweat N Shine Yoga Centre. The atmosphere is friendly and peaceful, and the sessions are enjoyable. A great place to relax, stay active, and focus on your health. Highly recommended!',
        reviewerName: 'Google Reviewer', // TODO: Add reviewer name from Google
        sourceLabel: 'Google Review',
        rating: 5,
      },
      {
        id: 'rev-3',
        quote:
          "I've been attending Sweat and Shine Yoga Classes since March. The atmosphere is friendly and comfortable. Overall, a great place to practice yoga and stay consistent with your routine. Highly recommended!",
        reviewerName: 'Google Reviewer', // TODO: Add reviewer name from Google
        sourceLabel: 'Google Review',
        rating: 5,
      },
      {
        id: 'rev-4',
        quote:
          'Sweat n shine fitness studio is very nice sweat nd calm place. Very comfortable classes.',
        reviewerName: 'Google Reviewer', // TODO: Add reviewer name from Google
        sourceLabel: 'Google Review',
        rating: 5,
      },
      {
        id: 'rev-5',
        quote:
          "It's an amazing place where you can enjoy fitness with a variety of yoga aasans along with aerobics. Ruby comes up with creative strategies every week to keep the holistic growth of mind and body balance.",
        reviewerName: 'Google Reviewer', // TODO: Add reviewer name from Google
        sourceLabel: 'Google Review',
        rating: 5,
      },
    ] as GoogleReview[],
  },

  gallery: {
    eyebrow: 'Inside the Studio',
    heading: 'A calm, welcoming',
    headingItalic: 'atmosphere.',
    placeholderNote:
      'Representative placeholder studio imagery — easily swap with your own studio photographs in /src/data/site.ts.',
    items: [
      {
        id: 'gal-1',
        src: '/src/assets/images/hero_studio_sanctuary_1796555102018.jpg',
        alt: 'Sunlit main studio floor with rolled sage mats and indoor greenery',
        caption: 'Peaceful morning light across the practice floor (placeholder photo)',
        category: 'Studio Space',
        aspect: 'wide',
        isPlaceholder: true,
      },
      {
        id: 'gal-2',
        src: '/src/assets/images/studio_props_still_life_1796555104368.jpg',
        alt: 'Woven basket holding rolled sage and sand yoga mats with cork blocks',
        caption: 'Mindful essentials ready before every session (placeholder photo)',
        category: 'Atmosphere',
        aspect: 'tall',
        isPlaceholder: true,
      },
      {
        id: 'gal-3',
        src: '/src/assets/images/class_yoga_asanas_1796555103674.jpg',
        alt: 'Group practicing seated yoga stretches together in a warm room',
        caption: 'Friendly, guided yoga asanas for every pace (placeholder photo)',
        category: 'Yoga',
        aspect: 'square',
        isPlaceholder: true,
      },
      {
        id: 'gal-4',
        src: '/src/assets/images/class_aerobics_session_1796555103976.jpg',
        alt: 'Joyful aerobics session in bright natural daylight',
        caption: 'Energetic aerobics with fresh weekly routines (placeholder photo)',
        category: 'Aerobics',
        aspect: 'wide',
        isPlaceholder: true,
      },
      {
        id: 'gal-5',
        src: '/src/assets/images/studio_mindful_breathing_1796555105054.jpg',
        alt: 'Seated breathing and calm focus beside linen-draped windows',
        caption: 'Quiet moments for breath and peace of mind (placeholder photo)',
        category: 'Mindfulness',
        aspect: 'square',
        isPlaceholder: true,
      },
      {
        id: 'gal-6',
        src: '/src/assets/images/instructor_ruby_portrait_1796555102626.jpg',
        alt: 'Instructor seated warmly on a woven mat in natural light',
        caption: 'Warm, structured guidance every day (placeholder portrait)',
        category: 'Guidance',
        aspect: 'tall',
        isPlaceholder: true,
      },
    ] as GalleryItem[],
  },

  faqs: [
    {
      id: 'faq-experience',
      question: 'Do I need prior yoga or aerobics experience to join?',
      answer:
        'Not at all. Sessions are structured and gently guided so complete beginners feel comfortable right away, while regular practitioners can deepen their flexibility and stamina at their own pace.',
    },
    {
      id: 'faq-bring',
      question: 'What should I bring to my first class?',
      answer:
        'Please carry a water bottle, a small hand towel, and your own yoga mat if you have one. (Placeholder note: please confirm with the studio on WhatsApp whether spare mats are available for trial visitors.)',
      isPlaceholder: true,
    },
    {
      id: 'faq-wear',
      question: 'What should I wear for yoga and aerobics sessions?',
      answer:
        'Wear comfortable, breathable stretchable clothing that lets you move freely — such as cotton track pants or leggings with a relaxed t-shirt or kurta. Yoga is typically practiced barefoot; please confirm footwear preference for aerobics with the studio.',
    },
    {
      id: 'faq-timings',
      question: 'What are the studio hours and batch timings?',
      answer:
        'The studio is open Monday to Saturday from 7:00 AM to 8:00 PM, and closed on Sunday. Exact morning and evening batch slots are confirmed directly with the studio when you book your free trial.',
      isPlaceholder: true,
    },
    {
      id: 'faq-trial',
      question: 'How does the free trial class work?',
      answer:
        'Simply choose your preferred class, batch (morning or evening), and start date using our booking form or WhatsApp. We will confirm your trial slot so you can experience the atmosphere and meet Ruby Ma’am before deciding on a plan.',
    },
    {
      id: 'faq-batches',
      question: 'Are there ladies-only batches or mixed batches?',
      answer:
        '[Placeholder — to be confirmed with the studio] Please message or call +91 82189 86124 to confirm current ladies-only and mixed batch availability before booking.',
      isPlaceholder: true,
    },
    {
      id: 'faq-payments',
      question: 'What payment options are accepted for memberships?',
      answer:
        '[Placeholder — to be confirmed with the studio] Commonly UPI, cash, or bank transfer are accepted at local studios — please confirm exact payment modes and fee schedules directly with Sweat and Shine Fitness Studio.',
      isPlaceholder: true,
    },
    {
      id: 'faq-missed',
      question: 'What happens if I miss a class?',
      answer:
        '[Placeholder — to be confirmed with the studio] Please check directly with the studio about make-up sessions, switching between morning and evening batches, or pausing your membership while travelling.',
      isPlaceholder: true,
    },
    {
      id: 'faq-health',
      question: 'Can I attend if I have a health condition, recent surgery, or injury?',
      answer:
        'Your safety always comes first. Please consult your doctor before beginning a new exercise routine if you have any medical condition, pregnancy, recent surgery, or joint/back injury, and always inform your instructor before class so movements can be paced comfortably.',
    },
  ] as FaqItem[],

  booking: {
    // PLACEHOLDER WEBHOOK: Paste your Google Apps Script Web App URL here to log leads into Google Sheets.
    // Leave empty or keep the placeholder string to skip remote POST cleanly.
    webhookUrl: '',
    rateLimitCooldownMs: 30_000,
    interests: ['Yoga', 'Aerobics', 'Yoga + Aerobics', 'Not sure yet'] as const,
    batches: [
      { value: 'Morning' as const, label: 'Morning (7:00 AM – 11:00 AM · TBC)' },
      { value: 'Evening' as const, label: 'Evening (4:00 PM – 8:00 PM · TBC)' },
    ],
    experienceLevels: [
      { value: 'Beginner' as const, label: 'Beginner — starting fresh' },
      { value: 'Some experience' as const, label: 'Some experience — practiced occasionally' },
      { value: 'Regular' as const, label: 'Regular — looking for a consistent studio' },
    ],
  },
} as const;
