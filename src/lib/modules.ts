import {
  BarChart3,
  Building2,
  type LucideIcon,
  Megaphone,
  MessageCircle,
  Package,
  PhoneCall,
  ReceiptIndianRupee,
  Stethoscope,
  Store,
  Ticket,
  UserRound,
  Users,
} from 'lucide-react';

/**
 * Single source of truth for what Engageo offers. The header menu, footer,
 * home page and /services all read from here, so adding or renaming a module
 * is a one-file change. Slugs double as the anchors on /services.
 */

export type ModuleSlug =
  | 'ai-receptionist'
  | 'smart-queue'
  | 'whatsapp-automation'
  | 'patient-management'
  | 'billing'
  | 'inventory'
  | 'doctor-management'
  | 'staff-management'
  | 'business-analytics'
  | 'patient-acquisition'
  | 'multi-branch'
  | 'marketing';

export type ClinicModule = {
  slug: ModuleSlug;
  name: string;
  /** Few words for menus. */
  short: string;
  /** Outcome-led headline. */
  headline: string;
  /** Plain-language explanation a clinic owner gets in one read. */
  body: string;
  features: readonly { label: string; detail: string }[];
  Icon: LucideIcon;
};

export type ModuleGroup = {
  id: string;
  name: string;
  headline: string;
  body: string;
  modules: readonly ClinicModule[];
};

export const MODULE_GROUPS: readonly ModuleGroup[] = [
  {
    id: 'front-desk',
    name: 'Front desk',
    headline: 'Every patient answered, booked and seated.',
    body: 'Calls, messages and the waiting room, handled before your receptionist has to ask for help.',
    modules: [
      {
        slug: 'ai-receptionist',
        name: 'AI Receptionist (Ritu)',
        short: 'Answers calls and books 24/7',
        headline: 'Ritu picks up when your front desk can’t.',
        body: 'When a call goes unanswered, it forwards to Ritu, our AI receptionist. She answers the patient’s questions in their language and books the appointment on the same call.',
        features: [
          { label: '24/7 calls', detail: 'Lunch breaks, Sundays and 10 PM included.' },
          { label: 'Multilingual support', detail: 'Speaks 12 languages, including Indian English.' },
          { label: 'Appointment booking', detail: 'Checks the calendar and confirms a slot live.' },
          { label: 'Missed-call recovery', detail: 'An unanswered ring becomes a conversation.' },
        ],
        Icon: PhoneCall,
      },
      {
        slug: 'smart-queue',
        name: 'Smart Queue',
        short: 'Tells patients when to leave home',
        headline: 'Tells patients when to leave home.',
        body: 'Patients get a token on WhatsApp and wait wherever they like. Engageo compares the queue with their travel time, messages them when it is time to leave, and Ritu calls when it is their turn.',
        features: [
          { label: 'Digital tokens', detail: 'Token number and live position on WhatsApp.' },
          { label: 'Doctor-wise queues', detail: 'Each doctor has a separate, live line.' },
          { label: 'Live wait time', detail: 'Patients ask Ritu “how long?”, not your staff.' },
          { label: 'Leave-home alerts', detail: 'Based on the queue and their travel time.' },
          { label: 'A call at their turn', detail: 'Ritu tells them to walk in, and which cabin.' },
        ],
        Icon: Ticket,
      },
      {
        slug: 'whatsapp-automation',
        name: 'WhatsApp Automation',
        short: 'Bookings, reminders, follow-ups',
        headline: 'The messages your team never has time to send.',
        body: 'Patients can book, ask and reschedule on WhatsApp. Reminders and follow-ups go out by themselves, and anyone who misses a visit gets an easy way to rebook.',
        features: [
          { label: 'Bookings and enquiries', detail: 'A simple “hi” is enough to get started.' },
          { label: 'Reminders', detail: 'Sent 24 hours and 3 hours before the visit.' },
          { label: 'Follow-ups', detail: 'Aftercare and review visits, on schedule.' },
          { label: 'No-show recovery', detail: 'Missed visits get a rebooking message.' },
        ],
        Icon: MessageCircle,
      },
    ],
  },
  {
    id: 'patient-care',
    name: 'Patient care',
    headline: 'The full picture before the patient sits down.',
    body: 'Records and schedules in one place, so doctors spend their time on patients and not on paperwork.',
    modules: [
      {
        slug: 'patient-management',
        name: 'Patient Management',
        short: 'Profiles, records, prescriptions',
        headline: 'One patient, one complete file.',
        body: 'Open a patient’s profile and see who they are, why they came last time and what was prescribed. No registers to search and no repeated questions.',
        features: [
          { label: 'Patient profiles', detail: 'Contact details and key notes together.' },
          { label: 'Visit history', detail: 'Every past visit on one timeline.' },
          { label: 'Medical records', detail: 'Reports stay attached to the patient.' },
          { label: 'Prescriptions', detail: 'Written, saved and easy to find again.' },
        ],
        Icon: UserRound,
      },
      {
        slug: 'doctor-management',
        name: 'Doctor Management',
        short: 'Schedules and availability',
        headline: 'Know who is in, who is free and who is next.',
        body: 'Set each doctor’s hours once. Bookings follow their availability, and you can see how the day’s consultations are moving.',
        features: [
          { label: 'Schedules', detail: 'Weekly OPD hours for every doctor.' },
          { label: 'Availability', detail: 'Leave and breaks close those slots.' },
          { label: 'Consultation tracking', detail: 'See what is done, running and waiting.' },
        ],
        Icon: Stethoscope,
      },
    ],
  },
  {
    id: 'operations',
    name: 'Operations',
    headline: 'The back office, without the back-and-forth.',
    body: 'Money, stock, staff and branches in the same system your front desk already uses.',
    modules: [
      {
        slug: 'billing',
        name: 'Billing',
        short: 'Invoices, payments, dues',
        headline: 'The bill is ready when the patient is.',
        body: 'Create the invoice from the visit, record the payment and see what is still owed. Refunds stay linked to the original bill, so the day’s total makes sense.',
        features: [
          { label: 'Invoices', detail: 'Consultation and treatment on one bill.' },
          { label: 'Payments', detail: 'Recorded against the right invoice.' },
          { label: 'Outstanding dues', detail: 'See who owes what at a glance.' },
          { label: 'Refunds', detail: 'Tracked against the original bill.' },
        ],
        Icon: ReceiptIndianRupee,
      },
      {
        slug: 'inventory',
        name: 'Inventory',
        short: 'Stock, alerts, expiry',
        headline: 'Find out before you run out.',
        body: 'When an item is used or sold, the stock count drops by itself. You get a warning when something is running low or close to its expiry date.',
        features: [
          { label: 'Automatic stock deduction', detail: 'Counts update as items are used.' },
          { label: 'Low-stock alerts', detail: 'Reorder before the shelf is empty.' },
          { label: 'Expiry tracking', detail: 'Use older stock first and waste less.' },
        ],
        Icon: Package,
      },
      {
        slug: 'staff-management',
        name: 'Staff Management',
        short: 'Attendance, roles, permissions',
        headline: 'Everyone sees what they need. Nothing more.',
        body: 'Mark attendance, give each person a role and decide what they can open. Your receptionist sees the queue, your accountant sees the bills.',
        features: [
          { label: 'Attendance', detail: 'Who is in today, at a glance.' },
          { label: 'Roles and permissions', detail: 'Control access by job.' },
          { label: 'Performance', detail: 'See how work is spread across the team.' },
        ],
        Icon: Users,
      },
      {
        slug: 'multi-branch',
        name: 'Multi-Branch Management',
        short: 'One dashboard, every location',
        headline: 'All your clinics on one screen.',
        body: 'Compare branches, spot the one that needs attention and open its details, without calling each manager for numbers.',
        features: [
          { label: 'Centralized dashboard', detail: 'Every location in a single view.' },
          { label: 'Branch comparison', detail: 'Bookings and revenue side by side.' },
        ],
        Icon: Building2,
      },
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    headline: 'See what is working, then bring in more of it.',
    body: 'Clear numbers for the owner, and a steady way for new patients to find you.',
    modules: [
      {
        slug: 'business-analytics',
        name: 'Business Analytics',
        short: 'Revenue, retention, conversion',
        headline: 'Your clinic’s numbers, in plain sight.',
        body: 'See what you earned, how many patients came back, how many enquiries became visits and how full each doctor’s day was. No spreadsheets needed.',
        features: [
          { label: 'Revenue', detail: 'Track it by day, doctor or service.' },
          { label: 'Patient retention', detail: 'Who returns, and who stopped coming.' },
          { label: 'Conversion rates', detail: 'From first enquiry to actual visit.' },
          { label: 'Doctor utilization', detail: 'Find empty hours you can fill.' },
        ],
        Icon: BarChart3,
      },
      {
        slug: 'patient-acquisition',
        name: 'Patient Acquisition',
        short: 'Marketplace listing and leads',
        headline: 'Be there when patients are looking.',
        body: 'List your clinic on the Engageo marketplace. Patients find you, ask for an appointment, and the lead lands in the same system that books and reminds them.',
        features: [
          { label: 'Marketplace listing', detail: 'Your doctors and services on Engageo.' },
          { label: 'Appointment leads', detail: 'Requests go straight to your front desk.' },
          { label: 'Clinic promotion', detail: 'Get more visibility for your clinic.' },
        ],
        Icon: Store,
      },
      {
        slug: 'marketing',
        name: 'Marketing',
        short: 'Google Ads, Meta Ads, Business Profile',
        headline: 'Ads that lead to appointments, not just clicks.',
        body: 'We manage your Google and Meta ads and keep your Google Business Profile up to date. Enquiries come into Engageo, so you can see which ones became patients.',
        features: [
          { label: 'Google Ads', detail: 'Reach people searching for treatment.' },
          { label: 'Meta Ads', detail: 'Reach nearby patients on Instagram and Facebook.' },
          { label: 'Google Business Profile', detail: 'Accurate details on Search and Maps.' },
        ],
        Icon: Megaphone,
      },
    ],
  },
];

export const ALL_MODULES: readonly ClinicModule[] = MODULE_GROUPS.flatMap((g) => g.modules);

export const moduleHref = (slug: ModuleSlug): string => `/services/${slug}`;

export function getModule(slug: ModuleSlug): ClinicModule {
  return ALL_MODULES.find((m) => m.slug === slug)!;
}
