'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { cn } from '@/lib/utils';

type QA = {
  q: string;
  a: string;
};

const FAQS: readonly QA[] = [
  {
    q: 'What does Engageo do?',
    a: 'Engageo is one system for running a clinic. It has twelve services: AI receptionist, smart queue, WhatsApp automation, patient management, billing, inventory, doctor management, staff management, business analytics, patient acquisition, multi-branch management, and marketing.',
  },
  {
    q: 'How does Smart Queue know when a patient should leave home?',
    a: 'If the patient chooses to share their location on WhatsApp, Engageo works out their travel time to your clinic and compares it with the expected wait. When the two match, it sends a message to leave. Patients who do not share a location get an alert when only a few people are ahead of them.',
  },
  {
    q: 'Do I have to use all twelve services?',
    a: 'No. Tell us how your clinic works and where you need help most, and we will suggest where to start. The AI receptionist is a simple first step, because it works with the number you already have.',
  },
  {
    q: 'How does Engageo work with my existing phone?',
    a: 'You set your clinic number to auto-forward calls that go unanswered after 15 seconds. When your receptionist is busy or the clinic is closed, the call reaches Engageo instead of voicemail. The patient hears a trained voice, gets their questions answered, and can book an appointment \u2014 all on the same call. No hardware, no porting, no app for your team.',
  },
  {
    q: 'Is patient data secure?',
    a: 'All conversations are encrypted in transit and at rest. Data is stored in India (AWS Mumbai, ap-south-1) and never leaves the country. We operate under ISO 27001 controls and are aligned with DPDP 2023 from day one. Your clinic owns the data \u2014 export or delete it within 72 hours on request.',
  },
];

export function FAQ(): JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionWrapper id="faq" ariaLabel="Frequently asked questions">
      <div className="mx-auto max-w-3xl text-center">
        <span className="section-label justify-center">Questions</span>
        <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tighter text-obsidian md:text-5xl lg:text-[56px]">
          The answers you came here for.
        </h2>
        <p className="mt-5 text-[15px] leading-relaxed text-subtle md:text-base">
          Still wondering if Engageo fits your clinic? Start here — or
          message us on WhatsApp and a human replies in under 8 seconds during
          IST working hours.
        </p>
      </div>

      <ul className="mx-auto mt-14 max-w-3xl divide-y divide-neutral-200 border-y border-neutral-200 md:mt-18">
        {FAQS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <li key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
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
                      ? 'border-primary-600 bg-primary-600 text-surface rotate-45'
                      : 'border-neutral-300 bg-surface text-obsidian group-hover:border-primary-400',
                  )}
                >
                  <Plus size={12} strokeWidth={2} aria-hidden="true" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={`faq-panel-${index}`}
                    key="content"
                    initial={{ height: 0, opacity: 0, clipPath: 'inset(0 100% 100% 0)' }}
                    animate={{ height: 'auto', opacity: 1, clipPath: 'inset(0 0% 0% 0)' }}
                    exit={{ height: 0, opacity: 0, clipPath: 'inset(0 100% 100% 0)' }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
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

      <div className="mx-auto mt-10 max-w-3xl text-center">
        <p className="text-[13px] text-subtle">
          More questions?{' '}
          <a
            href="https://wa.me/919699530806"
            className="font-medium text-obsidian underline-offset-4 hover:text-primary-600 hover:underline"
          >
            WhatsApp us directly
          </a>{' '}
          or{' '}
          <a
            href="/contact"
            className="font-medium text-obsidian underline-offset-4 hover:text-primary-600 hover:underline"
          >
            book a 15-minute call
          </a>
          .
        </p>
      </div>
    </SectionWrapper>
  );
}
