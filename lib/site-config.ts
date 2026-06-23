/* ============================================================
   SINGLE SOURCE OF TRUTH — practice facts & copy.
   Edit here; the whole landing page reads from this file.
   Do NOT add procedure-specific data to tracking payloads.
   ============================================================ */

export const siteConfig = {
  practice: "Dreams Plastic Surgery",
  surgeon: "Dr. Sergei Kalsow, MD",
  surgeonShort: "Dr. Sergei Kalsow",
  credentials: "Board-Certified Cosmetic & Reconstructive Plastic Surgeon",

  // ---- Hero ----
  headline: "The art of refined natural beauty.",
  sub:
    "Over 5,000 surgeries performed by Dr. Sergei Kalsow in New York City. Your journey to confidence begins here.",

  // ---- CTA labels (swappable for A/B testing — no code changes needed) ----
  cta: {
    // Primary lead CTA. Alternatives to A/B: "Start Your Transformation",
    // "Request Your Consultation", "Begin Your Journey", "See If You're a Candidate".
    // NEVER use "Submit"/"Send" or "Call Our Office".
    primary: "Book Your Consultation",
    primaryShort: "Book Consult", // compact label for the mobile header
    secondary: "View Results",
    call: "Call Now",
  },

  // ---- Trust ----
  rating: "5.0",
  ratingSource: "RealSelf + Google reviews",
  stats: [
    { value: 5000, suffix: "+", label: "Surgeries Performed" },
    { value: 15, suffix: "+", label: "Years Experience" },
    { value: 1, suffix: "", label: "Madison Ave Flagship" },
    { value: 4, suffix: "", label: "Board Certifications" },
  ],

  // ---- Consultation fee (also qualifies leads) ----
  consultation: {
    inPerson: "$250 in-person",
    virtual: "$500 virtual",
    note: "applied toward your surgery",
  },

  // ---- Contact ----
  phone: {
    display: "(212) 653-8726",
    tel: "+12126538726",
  },

  // ---- Memberships ----
  memberships: [
    { label: "American Board of Plastic Surgery (ABPS)", short: "ABPS", logo: "/img/logo/board-abps.png" },
    { label: "The Aesthetic Society (ASAPS)", short: "ASAPS", logo: "/img/logo/board-asaps.png" },
    { label: "American Society of Plastic Surgeons (ASPS)", short: "ASPS", logo: "/img/logo/board-asps.png" },
    { label: "NY Regional Society of Plastic Surgeons", short: "NY Regional", logo: "/img/logo/board-ny-regional.png" },
  ],

  // ---- Social ----
  social: {
    instagram: "https://www.instagram.com/dreamsplasticsurgery",
    youtube: "https://www.youtube.com/@dreamsplasticsurgery",
    facebook: "https://www.facebook.com/dreamsplasticsurgery",
  },

  // ---- Locations ----
  locations: [
    {
      id: "nyc",
      name: "New York City",
      region: "Madison Ave",
      badge: "Flagship",
      address: "635 Madison Avenue, 17th Floor",
      cityState: "New York, NY 10022",
      hours: "Open 6 days a week · Clinic hours Wed & Sat",
      phoneDisplay: "(212) 653-8726",
      phoneTel: "+12126538726",
      // https://maps.google.com — used for "Get directions"
      directions:
        "https://www.google.com/maps/search/?api=1&query=635+Madison+Avenue+17th+Floor+New+York+NY+10022",
      image: "/img/team/clinic-01.jpg",
      gradientClass: "location-image-grad-1",
    },
  ],

  // ---- Doctor letter (condensed authority block) ----
  authority: {
    eyebrow: "Why Dr. Kalsow",
    heading: "Dear future and\ncurrent patients,",
    paragraphs: [
      "My name is Dr. Sergei Kalsow. I'm a Board-Certified plastic surgeon practicing in New York City, with over 15 years of experience and more than 5,000 surgeries performed.",
      "The most rewarding part of being a plastic surgeon is seeing how my work improves my patients' lives. I aim to stay up-to-date with the best practices in aesthetic and reconstructive surgery and to deliver the most natural-looking results possible, safely and with care at every step.",
    ],
    credentials: ["Board-Certified", "15+ Years", "5,000+ Surgeries", "Madison Ave · NYC"],
    portrait: "/img/portrait/dr-kalsow-home.jpg",
  },

  // ---- Press (display-only, recognizable media wordmarks) ----
  press: ["Vogue", "Harper's Bazaar", "The New York Times", "ELLE", "Cosmopolitan", "Glamour"],

  // ---- Testimonials (condensed from real 5★ reviews on the live sites) ----
  testimonials: [
    {
      initials: "SM",
      name: "Sarah M.",
      meta: "Lipo 360 + BBL · 2024",
      stars: 5,
      body:
        "Dr. Kalsow truly transformed my confidence. The results feel completely natural and his entire team made me feel safe at every step of the journey.",
    },
    {
      initials: "JL",
      name: "Jessica L.",
      meta: "Rhinoplasty · 2024",
      stars: 5,
      body:
        "From the first consultation I felt heard. He took the time to understand exactly what I wanted and the outcome exceeded every expectation I had.",
    },
    {
      initials: "AR",
      name: "Anna R.",
      meta: "Breast Augmentation · 2024",
      stars: 5,
      body:
        "A true artist. The level of detail and care that goes into every consultation is unmatched in NYC. I'd recommend him to anyone considering surgery.",
    },
    {
      initials: "MD",
      name: "Maria D.",
      meta: "Mommy Makeover · 2023",
      stars: 5,
      body:
        "After two kids I never thought I'd feel like myself again. Dr. Kalsow gave me back my confidence. The results look like me, only better.",
    },
    {
      initials: "TK",
      name: "Thomas K.",
      meta: "Gynecomastia · 2023",
      stars: 5,
      body:
        "Professional, discreet, and genuinely caring. The whole experience was smooth and the result is exactly what I hoped for. Highly recommend.",
    },
    {
      initials: "LC",
      name: "Lauren C.",
      meta: "Facelift · 2024",
      stars: 5,
      body:
        "Natural, refreshed, never 'done'. People keep asking if I've been on vacation. That's exactly the result I wanted and Dr. Kalsow delivered.",
    },
  ],

  // ---- FAQ (objection handling + FAQPage schema) ----
  faq: [
    {
      q: "Is the consultation fee refundable or applied to surgery?",
      a: "The consultation fee ($250 in-person / $500 virtual) is applied toward the cost of your surgery if you choose to proceed. It reserves dedicated one-on-one time with Dr. Kalsow to review your goals and build a personalized plan.",
    },
    {
      q: "Is Dr. Kalsow board-certified?",
      a: "Yes. Dr. Sergei Kalsow is a Board-Certified Cosmetic & Reconstructive Plastic Surgeon and a member of the American Board of Plastic Surgery (ABPS), The Aesthetic Society (ASAPS), the American Society of Plastic Surgeons (ASPS), and the NY Regional Society of Plastic Surgeons.",
    },
    {
      q: "Where are you located?",
      a: "Our office is at 635 Madison Avenue, 17th Floor, New York, NY 10022. We're open 6 days a week, with clinic hours on Wednesday and Saturday.",
    },
    {
      q: "What is recovery like?",
      a: "Recovery varies by procedure. During your consultation, Dr. Kalsow will walk you through a realistic timeline, aftercare, and what to expect at each stage of healing so you can plan with confidence.",
    },
    {
      q: "Do you offer financing?",
      a: "Yes. Flexible financing options are available to help make your procedure attainable. We'll review the options that fit your situation during your consultation.",
    },
    {
      q: "Are virtual consultations available?",
      a: "Absolutely. If you can't visit in person, a $500 virtual consultation lets you meet Dr. Kalsow remotely. As with in-person consults, the fee is applied toward your surgery.",
    },
  ],

  legal: {
    privacy: "/privacy",
    terms: "/terms",
    accessibility: "/accessibility",
  },

  meta: {
    title: "Board-Certified Plastic Surgery in NYC | Dr. Sergei Kalsow",
    description:
      "Dr. Sergei Kalsow, MD, Board-Certified plastic surgeon in New York City. Over 5,000 surgeries performed. Book your private consultation today.",
    // OG image: doctor portrait / neutral brand image — never a before/after.
    ogImage: "/img/portrait/dr-kalsow-home.jpg",
    url: "https://drkalsow-consult.com", // TODO: set production domain
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Estimated response-time copy for the thank-you page. */
export const RESPONSE_TIME = "1 business day";
