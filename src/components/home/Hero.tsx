'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { ModuleVisual } from '@/components/modules/ModuleVisual';
import { COMPANY, CTA } from '@/lib/constants';
import type { ModuleSlug } from '@/lib/modules';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as const;

/** One patient's visit, told through the modules that handle each moment. */
const VISIT: readonly { label: string; slug: ModuleSlug }[] = [
  { label: 'Call', slug: 'ai-receptionist' },
  { label: 'Queue', slug: 'smart-queue' },
  { label: 'Visit', slug: 'patient-management' },
  { label: 'Bill', slug: 'billing' },
  { label: 'Stock', slug: 'inventory' },
];

const HEADLINE = ['Run', 'your', 'whole', 'clinic'];

const lineVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const wordVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

function VisitTour(): JSX.Element {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  const stage = VISIT[active]!;

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <div
          className="grid flex-1 grid-cols-5 gap-1.5"
          role="group"
          aria-label="Steps of a patient visit"
        >
          {VISIT.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
                setPlaying(true);
              }}
              className="group min-h-11 text-left"
            >
              <span className="block h-1 overflow-hidden rounded-full bg-neutral-200">
                <motion.span
                  className="block h-full rounded-full bg-primary-500"
                  style={{ originX: 0 }}
                  initial={false}
                  animate={{ scaleX: i <= active ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              </span>
              <span
                className={cn(
                  'mt-2 block text-[13px] font-semibold transition-colors',
                  i === active ? 'text-obsidian' : 'text-subtle group-hover:text-obsidian',
                )}
              >
                {s.label}
              </span>
            </button>
          ))}
        </div>
        {!reduced ? (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause the tour' : 'Play the tour'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-surface text-obsidian transition-colors hover:border-primary-300 hover:text-primary-600"
          >
            {playing ? (
              <Pause size={15} aria-hidden="true" />
            ) : (
              <Play size={15} aria-hidden="true" />
            )}
          </button>
        ) : null}
      </div>

      <motion.div
        key={stage.slug}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <ModuleVisual
          slug={stage.slug}
          paused={!playing}
          onEnd={() => setActive((i) => (i + 1) % VISIT.length)}
        />
      </motion.div>
    </div>
  );
}

export function Hero(): JSX.Element {
  return (
    <section className="relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-16">
      <div className="container grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <h1 className="font-display text-[44px] font-bold leading-[1.1] tracking-tighter text-obsidian md:text-6xl md:leading-[1.1] xl:text-[76px]">
            <motion.span
              className="block"
              variants={lineVariants}
              initial="hidden"
              animate="visible"
            >
              {HEADLINE.map((word) => (
                <motion.span
                  key={word}
                  variants={wordVariants}
                  className="mr-[0.24em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.span>{' '}
            <motion.span className="serif-hero block" {...rise(0.4)}>
              from one place.
            </motion.span>
          </h1>

          <motion.p
            className="mt-6 max-w-lg text-[17px] leading-relaxed text-subtle md:text-lg"
            {...rise(0.55)}
          >
            Engageo answers your calls, manages your queue, keeps patient records, sends the bills
            and tracks your stock. Built for Indian clinics and hospitals.
          </motion.p>

          <motion.div className="mt-9 flex flex-col gap-3 sm:flex-row" {...rise(0.7)}>
            <a
              href={CTA.audit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-7 py-4 text-[15px] font-semibold text-white shadow-glow-sm transition-all hover:-translate-y-0.5 hover:bg-primary-600 active:scale-[0.98]"
            >
              {CTA.audit.label}
              <ArrowRight
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-surface px-7 py-4 text-[15px] font-semibold text-obsidian transition-colors hover:border-obsidian"
            >
              See all 12 services
            </Link>
          </motion.div>

          <motion.p className="mt-9 text-[14px] text-subtle" {...rise(0.85)}>
            Live in{' '}
            <strong className="font-semibold text-obsidian">{COMPANY.liveClinics}+ clinics</strong>.
            Unanswered calls picked up in{' '}
            <strong className="font-semibold text-obsidian">
              {COMPANY.responseSeconds} seconds
            </strong>
            , in <strong className="font-semibold text-obsidian">12 languages</strong>.
          </motion.p>
        </div>

        <motion.div className="mx-auto w-full max-w-md lg:max-w-none" {...rise(0.3)}>
          <VisitTour />
        </motion.div>
      </div>
    </section>
  );
}
