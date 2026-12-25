'use client';

import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  MessageCircle,
  PhoneCall,
  ReceiptIndianRupee,
  Ticket,
} from 'lucide-react';
import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import { Count, EASE } from '@/components/modules/kit';
import { SectionWrapper } from '@/components/shared/SectionWrapper';

/** Seconds between one step starting and the next. */
const STEP = 1.3;

type SceneProps = { on: boolean; at: number };

/** Fades a piece of a scene in, `delay` seconds after its step starts. */
function Rise({
  on,
  delay,
  className,
  children,
}: {
  on: boolean;
  delay: number;
  className?: string;
  children: ReactNode;
}): JSX.Element {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function CallScene({ on, at }: SceneProps): JSX.Element {
  return (
    <div className="space-y-2">
      <span className="block text-[13px] text-subtle">Pick a time to talk</span>
      <div className="grid grid-cols-3 gap-2">
        {['11 AM', '2 PM', '5 PM'].map((t, i) => (
          <span
            key={t}
            className="relative flex h-10 items-center justify-center rounded-lg border border-neutral-200 text-[13px] font-semibold text-obsidian"
          >
            {t}
            {i === 1 ? (
              <motion.span
                className="absolute -inset-px flex items-center justify-center rounded-lg bg-primary-500 text-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: on ? 1 : 0 }}
                transition={{ duration: 0.6, delay: at + 0.4, ease: EASE }}
              >
                {t}
              </motion.span>
            ) : null}
          </span>
        ))}
      </div>
      <Rise
        on={on}
        delay={at + 0.9}
        className="flex h-11 items-center gap-2.5 rounded-lg bg-emerald-50 px-3 text-[13px] font-semibold text-emerald-700"
      >
        <CalendarCheck size={16} /> Meeting booked
      </Rise>
    </div>
  );
}

const PICKS = [
  { name: 'AI Receptionist', Icon: PhoneCall, chosen: true },
  { name: 'Smart Queue', Icon: Ticket, chosen: true },
  { name: 'Billing', Icon: ReceiptIndianRupee, chosen: false },
] as const;

function PickScene({ on, at }: SceneProps): JSX.Element {
  return (
    <div className="space-y-1">
      {PICKS.map(({ name, Icon, chosen }, i) => (
        <div
          key={name}
          className="flex h-10 items-center gap-2.5 text-[13px] font-semibold text-obsidian"
        >
          <Icon size={16} className="text-primary-600" />
          {name}
          <span className="relative ml-auto h-[22px] w-[38px] overflow-hidden rounded-full bg-neutral-200">
            <motion.span
              className="absolute inset-0 rounded-full bg-primary-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: on && chosen ? 1 : 0 }}
              transition={{ duration: 0.5, delay: at + 0.3 + i * 0.5, ease: EASE }}
            />
            <motion.span
              className="absolute left-[3px] top-[3px] h-4 w-4 rounded-full bg-white shadow-sm"
              initial={{ x: 0 }}
              animate={{ x: on && chosen ? 16 : 0 }}
              transition={{ duration: 0.5, delay: at + 0.3 + i * 0.5, ease: EASE }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

function SetupScene({ on, at }: SceneProps): JSX.Element {
  return (
    <div className="space-y-1">
      {['Doctors and timings', 'Fees and services', 'Your clinic number'].map((t, i) => (
        <div
          key={t}
          className="flex h-10 items-center gap-2.5 text-[13px] font-semibold text-obsidian"
        >
          <span className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-neutral-300">
            <motion.span
              className="absolute -inset-px flex items-center justify-center rounded-full bg-emerald-600 text-white"
              initial={{ scale: 0 }}
              animate={{ scale: on ? 1 : 0 }}
              transition={{ duration: 0.5, delay: at + 0.3 + i * 0.45, ease: EASE }}
            >
              <Check size={12} strokeWidth={3} />
            </motion.span>
          </span>
          {t}
        </div>
      ))}
    </div>
  );
}

function RunScene({ on, at }: SceneProps): JSX.Element {
  return (
    <div className="grid grid-cols-2 gap-2">
      {[
        { label: 'Calls', value: 38, Icon: PhoneCall },
        { label: 'In queue', value: 6, Icon: Ticket },
        { label: 'Bills', value: 24, Icon: ReceiptIndianRupee },
        { label: 'Messages', value: 57, Icon: MessageCircle },
      ].map(({ label, value, Icon }) => (
        <div key={label} className="rounded-lg border border-neutral-200 px-3 py-1.5">
          <span className="flex items-center gap-1.5 text-[12px] text-subtle">
            <Icon size={13} className="text-primary-600" /> {label}
          </span>
          <span className="block text-[18px] font-semibold leading-6 text-obsidian">
            <Count value={on ? value : 0} start={0} duration={at + 1.8} />
          </span>
        </div>
      ))}
    </div>
  );
}

const STEPS: readonly { title: string; body: string; Scene: (p: SceneProps) => JSX.Element }[] = [
  {
    title: 'Tell us about your clinic',
    body: 'Book a short meeting. We learn how your day runs and where you lose time.',
    Scene: CallScene,
  },
  {
    title: 'Choose what you need',
    body: 'Start with one service or take all twelve. Add more whenever you want.',
    Scene: PickScene,
  },
  {
    title: 'We set it up with you',
    body: 'We add your doctors, timings and fees, then test it all. You keep your number.',
    Scene: SetupScene,
  },
  {
    title: 'Run your day from one place',
    body: 'Calls, queue, bills and messages come together on one screen.',
    Scene: RunScene,
  },
];

function StepCard({
  index,
  title,
  body,
  Scene,
}: (typeof STEPS)[number] & { index: number }): JSX.Element {
  const ref = useRef<HTMLLIElement>(null);
  const on = useInView(ref, { once: true, amount: 0.4 });
  /* Side by side the cards take turns. Stacked, each plays when scrolled to. */
  const wide = typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches;
  const at = on && wide ? index * STEP : 0;

  return (
    <li ref={ref}>
      <span
        aria-hidden="true"
        className="block h-[3px] overflow-hidden rounded-full bg-neutral-200"
      >
        <motion.span
          className="block h-full bg-primary-500"
          style={{ originX: 0 }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: on ? 1 : 0 }}
          transition={{ duration: STEP, delay: at, ease: 'linear' }}
        />
      </span>
      <div
        aria-hidden="true"
        className="mt-5 flex h-[172px] flex-col justify-center rounded-2xl border border-neutral-200 bg-white px-4 shadow-[0_1px_2px_rgba(15,13,11,0.04),0_16px_32px_-16px_rgba(15,13,11,0.18)]"
      >
        <Scene on={on} at={at} />
      </div>
      <h3 className="mt-5 font-display text-[18px] font-bold leading-snug tracking-tight text-obsidian">
        {index + 1}. {title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-subtle">{body}</p>
    </li>
  );
}

/** How a clinic gets started. The four scenes play in order, once. */
export function HowItWorks(): JSX.Element {
  return (
    <SectionWrapper
      id="how-it-works"
      ariaLabel="How to get started with Engageo"
      className="bg-sand/40"
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="section-label justify-center">The Protocol</span>
        <h2 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tighter text-obsidian md:text-5xl md:leading-[1.1] lg:text-[56px] lg:leading-[1.1]">
          Getting started is <span className="serif-hero">simple.</span>
        </h2>
        <p className="mt-5 text-[15px] leading-relaxed text-subtle md:text-base">
          Four steps, and our team is with you in each one.
        </p>
      </div>

      <ol className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <StepCard key={step.title} index={i} {...step} />
        ))}
      </ol>

      <div className="mt-12 text-center">
        <Link
          href="/how-it-works"
          className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary-600 transition-colors hover:text-primary-700"
        >
          See a full patient visit
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </SectionWrapper>
  );
}
