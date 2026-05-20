// ============================================
// SECDEP — Constants & Site Data
// ============================================

export const SITE_NAME = "SECDEP";
export const SITE_FULL_NAME = "St. Elizabeth Community Development Program, Inc.";
export const SITE_TAGLINE = "Empowering Communities Since 1997";
export const SITE_DESCRIPTION =
  "A community-based microfinance institution dedicated to uplifting Filipino families through accessible financial services, livelihood training, and sustainable community development.";

// ============================================
// Navigation
// ============================================

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#mission" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const PAGE_VARIANTS = [
  { label: "Traditional", href: "/v1" },
  { label: "Modern", href: "/v2" },
];

// ============================================
// Contact Information
// ============================================

export const CONTACT_INFO = {
  address: "Door 3, 402 Arguelles Building, E. Lopez St., Jaro, Iloilo City 5000, Philippines",
  phone: "(+63 33) 320 6700",
  email: "info@secdep.org",
  hours: "Monday – Friday, 8:00 AM – 5:00 PM",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.1234567890!2d122.5654321!3d10.7234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sJaro%2C+Iloilo+City!5e0!3m2!1sen!2sph!4v1234567890",
};

// ============================================
// Mission & Vision
// ============================================

export const MISSION =
  "To provide accessible and responsive microfinance services and livelihood support that empower poor and marginalized Filipino families to achieve sustainable economic self-sufficiency and community well-being.";

export const VISION =
  "A Philippine society where every family in marginalized communities has the opportunity, resources, and support to build a dignified and self-sufficient livelihood.";

export const VALUES = [
  {
    title: "Community Empowerment",
    description:
      "We believe in the inherent capacity of communities to transform their own lives when given the right tools and opportunities.",
    icon: "users",
  },
  {
    title: "Integrity & Accountability",
    description:
      "We uphold the highest standards of transparency and responsible stewardship of the resources entrusted to us.",
    icon: "shield",
  },
  {
    title: "Inclusive Development",
    description:
      "We prioritize the poorest and most vulnerable, ensuring no family is left behind in the journey toward prosperity.",
    icon: "heart",
  },
];

// ============================================
// Core Services
// ============================================

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    title: "Microfinance Loans",
    description:
      "Accessible micro-loans designed to fuel small businesses, support family enterprises, and lift communities out of poverty through responsible lending.",
    icon: "banknotes",
    features: [
      "Regular Loans for micro-entrepreneurs",
      "Special Loans for education & emergencies",
      "Group lending with peer support",
      "Flexible repayment schedules",
    ],
  },
  {
    title: "Livelihood Training",
    description:
      "Comprehensive skills training programs that equip individuals and families with the practical knowledge to build sustainable livelihoods.",
    icon: "academic-cap",
    features: [
      "Business management fundamentals",
      "Financial literacy workshops",
      "Technical skills development",
      "Market access assistance",
    ],
  },
  {
    title: "Savings Programs",
    description:
      "Secure and accessible savings products that encourage a culture of financial discipline and provide a safety net for families.",
    icon: "piggy-bank",
    features: [
      "Regular savings accounts",
      "Time deposit options",
      "Group savings programs",
      "Emergency fund building",
    ],
  },
];

// ============================================
// Impact Statistics
// ============================================

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export const IMPACT_STATS: StatItem[] = [
  { value: 15000, suffix: "+", label: "Families Empowered" },
  { value: 250, suffix: "M+", label: "Pesos Disbursed" },
  { value: 45, suffix: "+", label: "Partner Communities" },
  { value: 27, suffix: "", label: "Years of Service" },
];

// ============================================
// Timeline / History
// ============================================

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "1997",
    title: "Foundation",
    description:
      "SECDEP was established in Iloilo City under the patronage of St. Elizabeth, with a mission to serve marginalized communities through micro-lending.",
  },
  {
    year: "2002",
    title: "Expansion to Rural Areas",
    description:
      "Extended services beyond urban Iloilo to reach farming and fishing communities across the province and into Antique.",
  },
  {
    year: "2008",
    title: "Livelihood Programs Launch",
    description:
      "Introduced comprehensive livelihood training programs alongside financial services, taking a holistic approach to community development.",
  },
  {
    year: "2015",
    title: "MCPI Membership",
    description:
      "Became a recognized member of the Microfinance Council of the Philippines, Inc. (MCPI), affirming industry-standard practices.",
  },
  {
    year: "2024",
    title: "Digital Transformation",
    description:
      "Launched digital platforms to modernize loan applications, savings tracking, and community engagement for greater accessibility.",
  },
];

// ============================================
// Social Media (Placeholders)
// ============================================

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "Twitter", href: "#", icon: "twitter" },
  { label: "Instagram", href: "#", icon: "instagram" },
];
