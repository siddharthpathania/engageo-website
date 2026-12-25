/**
 * ─── Engageo — site-wide constants ───────────────────────────────
 * Single source of truth for metadata, navigation, social, contact.
 * Imported by layout.tsx, Header, Footer, sitemap, SEO schemas.
 * ────────────────────────────────────────────────────────────────
 */

// ─── Site metadata ───────────────────────────────────────────────

export const SITE_CONFIG = {
  name: 'Engageo',
  shortName: 'Engageo',
  title: 'Engageo — Clinic Management Software with an AI Receptionist',
  titleTemplate: '%s · Engageo',
  description:
    'Engageo is one system to run an Indian clinic or hospital: an AI receptionist that answers missed calls in 12 languages, smart queue, WhatsApp automation, patient records, billing, inventory, staff management, analytics and marketing.',
  tagline: 'Run your whole clinic from one place.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.engageoagency.com').replace(/\/$/, ''),
  ogImage: '/opengraph-image',
  ogImageAlt: 'Engageo — one system to run your clinic, with an AI receptionist',
  locale: 'en_IN',
  language: 'en',
  region: 'IN',
  currency: 'INR',
  keywords: [
    'clinic management software india',
    'hospital management software india',
    'clinic billing software india',
    'clinic queue management system',
    'patient management software india',
    'missed call recovery for clinics india',
    'missed call recovery for hospitals india',
    'ai receptionist for clinics india',
    'ai receptionist for hospitals india',
    'whatsapp automation for clinics india',
    'automated appointment booking india',
    'dental clinic missed calls',
    'ivf clinic patient recovery',
    'hospital call answering service india',
    'patient booking automation india',
  ],
  twitterHandle: '@EngageoAgency',
  creator: 'Engageo',
} as const;

// ─── Main navigation ─────────────────────────────────────────────

export type NavLink = {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
};

export const MAIN_NAV: readonly NavLink[] = [
  {
    label: 'How It Works',
    href: '/#protocol',
    description: 'The 8-second recovery flow in three stages.',
  },
  {
    label: 'Who It\u2019s For',
    href: '/#who-its-for',
    description: 'Dental, dermatology, IVF, hair transplant clinics.',
  },
  {
    label: 'Pricing',
    href: '/#pricing',
    description: 'Solo, Growth, and Enterprise — from ₹7,499/month.',
  },
  {
    label: 'FAQ',
    href: '/#faq',
    description: 'Legality, AI detection, HMS integration.',
  },
] as const;

// ─── Call-to-action links ────────────────────────────────────────

export const CTA = {
  audit: {
    label: 'Book a Meeting',
    href: 'https://cal.com/engageo',
    shortLabel: 'Book a Meeting',
  },
  demo: {
    label: 'Hear a Recovery in Action',
    href: 'https://wa.me/919699530806?text=Hi%20Engageo%2C%20I%27d%20like%20to%20see%20a%20demo.',
    shortLabel: 'Hear Demo',
  },
  whatsapp: {
    label: 'Chat on WhatsApp',
    href: 'https://wa.me/919699530806?text=Hi%20Engageo%2C%20I%27d%20like%20to%20see%20a%20demo%20for%20my%20clinic.',
    shortLabel: 'WhatsApp',
  },
  book: {
    label: 'Book a 20-min Call',
    href: 'https://cal.com/engageo',
    shortLabel: 'Book Call',
  },
  cal: {
    label: 'Book a Strategy Call',
    href: 'https://cal.com/engageo',
    shortLabel: 'Book Call',
  },
} as const;

// ─── Contact info ────────────────────────────────────────────────

export const CONTACT = {
  email: 'engageoagency@gmail.com',
  emailSupport: 'engageoagency@gmail.com',
  phone: '+91 96995 30806',
  phoneE164: '+919699530806',
  whatsapp: '+91 96995 30806',
  whatsappE164: '919699530806',
  whatsappLink:
    'https://wa.me/919699530806?text=Hi%20Engageo%2C%20I%27d%20like%20to%20learn%20more.',
  // Street address and postal code are intentionally omitted from the site —
  // we publish only city/region/country. Keep it that way unless there's a
  // deliberate decision to expose the registered office publicly.
  address: {
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
    countryCode: 'IN',
  },
  hours: {
    label: 'Mon\u2013Sat, 10:00\u201319:00 IST',
    days: 'Mon\u2013Sat',
    start: '10:00',
    end: '19:00',
    tz: 'Asia/Kolkata',
  },
} as const;

// ─── Company info ────────────────────────────────────────────────

export const COMPANY = {
  legalName: 'Engageo Agency LLP',
  foundingYear: 2024,
  foundingLocation: 'Pune, India',
  liveClinics: 47,
  avgRecoveryINR: 24_000,
  responseSeconds: 15,
} as const;

// ─── Footer navigation ───────────────────────────────────────────

export type FooterSection = {
  title: string;
  links: readonly NavLink[];
};

/**
 * Legal pages that exist as real, server-reachable routes (each returns 200).
 * Rendered in the footer bottom bar and reused in FOOTER_NAV. Order matches
 * the footer's "Terms of Service | Security | Privacy Policy" display.
 */
export const LEGAL_LINKS: readonly NavLink[] = [
  { label: 'Terms of Service', href: '/terms-of-service' },
  { label: 'Security', href: '/security' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Refund Policy', href: '/refund-policy' },
] as const;

export const FOOTER_NAV: readonly FooterSection[] = [
  {
    title: 'Product',
    links: [
      { label: 'How It Works', href: '/#protocol' },
      { label: 'Features', href: '/#features' },
      { label: 'Pricing', href: '/#pricing' },
      { label: 'Decision Lifecycle', href: '/#decision-lifecycle' },
      { label: 'Integrations', href: '/#integrations' },
    ],
  },
  {
    title: 'By specialty',
    links: [
      { label: 'Dental', href: '/clinics/dental' },
      { label: 'Dermatology', href: '/clinics/dermatology' },
      { label: 'IVF & Fertility', href: '/clinics/ivf' },
      { label: 'Hair Transplant', href: '/clinics/hair-transplant' },
      { label: 'Orthopaedics', href: '/clinics/orthopaedics' },
      { label: 'Ophthalmology', href: '/clinics/ophthalmology' },
      { label: 'Gynaecology', href: '/clinics/gynaecology' },
      { label: 'Hospitals', href: '/clinics#hospitals-intro' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [...LEGAL_LINKS],
  },
] as const;

// ─── Social links ────────────────────────────────────────────────

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
};

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/company/engageo-agency/',  handle: 'engageo-agency' },
  { label: 'Twitter',   href: 'https://x.com/EngageoAgency',                      handle: '@EngageoAgency' },
  { label: 'Instagram', href: 'https://www.instagram.com/engageo.agency/',        handle: '@engageo.agency' },
  { label: 'Pinterest', href: 'https://in.pinterest.com/engageoagency/',          handle: 'engageoagency' },
  { label: 'YouTube',   href: 'https://youtube.com/@engageo',                     handle: '@engageo' },
  { label: 'WhatsApp',  href: CONTACT.whatsappLink,                    handle: CONTACT.whatsapp },
] as const;

// ─── Key metrics (for hero / trust bar) ──────────────────────────

export const KEY_METRICS = [
  { label: 'Revenue Recovered', value: '\u20B924K',   hint: 'per clinic / month' },
  { label: 'Response Time',     value: '< 15s',       hint: 'call answered' },
  { label: 'Clinics Live',      value: '47+',         hint: 'across India' },
  { label: 'Guarantee',         value: '15 bookings', hint: 'first 30 days' },
] as const;

// ─── Pricing tiers ───────────────────────────────────────────────

export type PricingTier = {
  id: 'solo' | 'growth' | 'enterprise';
  name: string;
  label: string;
  price: number | null;
  priceLabel: string;
  cadence: string;
  addOn?: string;
  description: string;
  featured?: boolean;
};

export const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: 'solo',
    name: 'Solo',
    label: '1 clinic',
    price: 7_499,
    priceLabel: '\u20B97,499',
    cadence: '/ month',
    addOn: '150 calls included, then \u20B97/min',
    description:
      'For a single clinic. Every missed call gets answered, the appointment lands in your calendar, and a free CRM tracks every patient.',
  },
  {
    id: 'growth',
    name: 'Growth',
    label: 'Up to 3 clinics',
    price: 22_497,
    priceLabel: '\u20B922,497',
    cadence: '/ month',
    addOn: '450 calls included, then \u20B97/min',
    description:
      'For multi-doctor clinics and small chains. Up to three clinic numbers, a shared multi-clinic dashboard, and priority support.',
    featured: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    label: 'Hospital chains \u00B7 4+ locations',
    price: null,
    priceLabel: 'Custom',
    cadence: '',
    addOn: 'Unlimited calls & locations',
    description:
      'For chains expanding across cities: unlimited locations and calls, HMS/PMS integration, a dedicated success manager, and an SLA.',
  },
] as const;

// ─── Clinic verticals we serve ───────────────────────────────────

export const CLINIC_VERTICALS = [
  { name: 'Dental',          slug: 'dental' },
  { name: 'Dermatology',     slug: 'dermatology' },
  { name: 'IVF & Fertility', slug: 'ivf' },
  { name: 'Hair Transplant', slug: 'hair-transplant' },
  { name: 'Orthopaedics',    slug: 'orthopaedics' },
  { name: 'Ophthalmology',   slug: 'ophthalmology' },
  { name: 'Gynaecology',     slug: 'gynaecology' },
] as const;
