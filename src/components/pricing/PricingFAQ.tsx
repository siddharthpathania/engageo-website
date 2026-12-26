'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type QA = {
  q: string;
  a: string;
};

const FAQS: readonly QA[] = [
  {
    q: 'How is my price worked out?',
    a: 'Plans start at ₹999 a month. The price goes up with each service you add and with the number of clinics you have. Choose your services in the form on this page and we will send you the total before you pay anything.',
  },
  {
    q: 'How much is the AI Receptionist?',
    a: '₹7,499 a month for one clinic. It includes 150 answered calls a month, appointment booking, WhatsApp reminders, a CRM to track every patient, and all 12 languages. After 150 calls it costs ₹7 per minute. Calls that do not connect are not counted.',
  },
  {
    q: 'Can I add or remove services later?',
    a: 'Yes. Start with one and add more when you need them. We confirm the new monthly price before anything changes.',
  },
  {
    q: 'What if I have more than one clinic?',
    a: 'Tell us how many locations you have when you ask for a quote. We price the setup for all of them together.',
  },
  {
    q: 'Can I pay quarterly or yearly?',
    a: 'Yes. You can pay every month, every 3 months or once a year. Longer periods cost less per month, and your quote will show each option.',
  },
  {
    q: 'Do I need a credit card for the free trial?',
    a: 'No. You can try Engageo for 14 days without entering payment details. If you do not subscribe, the service pauses and you are not charged.',
  },
  {
    q: 'Are WhatsApp conversation charges included in the price?',
    a: 'No. Meta charges a fee per conversation (typically ₹0.35–₹0.85, depending on category). We pass it on at cost and show it in your dashboard.',
  },
  {
    q: 'Is there a setup fee?',
    a: 'No. Onboarding, template setup and go-live support are included.',
  },
];

export function PricingFAQ(): JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <ul className="mx-auto max-w-3xl divide-y divide-neutral-200 border-y border-neutral-200">
      {FAQS.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <li key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={`pricing-faq-${index}`}
              className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-primary-600 md:py-6"
            >
              <span
                className={cn(
                  'font-display text-base font-semibold leading-snug tracking-tight md:text-lg',
                  isOpen ? 'text-primary-600' : 'text-obsidian',
                )}
              >
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                  isOpen
                    ? 'rotate-45 border-primary-600 bg-primary-600 text-surface'
                    : 'border-neutral-300 bg-surface text-obsidian group-hover:border-primary-400',
                )}
              >
                <Plus size={12} strokeWidth={2} aria-hidden="true" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={`pricing-faq-${index}`}
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-10 text-sm leading-relaxed text-subtle md:text-base">
                    {item.a}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
