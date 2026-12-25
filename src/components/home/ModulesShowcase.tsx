'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { ModuleVisual } from '@/components/modules/ModuleVisual';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { MODULE_GROUPS, moduleHref, type ModuleSlug } from '@/lib/modules';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as const;

export function ModulesShowcase(): JSX.Element {
  const [groupId, setGroupId] = useState(MODULE_GROUPS[0]!.id);
  const [slug, setSlug] = useState<ModuleSlug>(MODULE_GROUPS[0]!.modules[0]!.slug);
  const group = MODULE_GROUPS.find((g) => g.id === groupId)!;

  return (
    <SectionWrapper id="features" ariaLabel="Everything Engageo does" className="bg-sand/40">
      <div className="max-w-2xl">
        <span className="section-label">What we do</span>
        <h2 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tighter text-obsidian md:text-5xl lg:text-[56px]">
          Twelve services. <span className="serif-hero">One login.</span>
        </h2>
        <p className="mt-5 text-[16px] leading-relaxed text-subtle md:text-lg">
          Pick a part of your clinic and see what Engageo takes off your hands.
        </p>
      </div>

      <div
        role="group"
        aria-label="Choose a part of your clinic"
        className="mt-10 grid grid-cols-2 gap-1.5 rounded-2xl border border-neutral-200 bg-surface p-1.5 md:inline-grid md:grid-cols-4"
      >
        {MODULE_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={g.id === groupId}
            onClick={() => {
              setGroupId(g.id);
              setSlug(g.modules[0]!.slug);
            }}
            className={cn(
              'relative min-h-11 rounded-xl px-5 py-2.5 text-[14px] font-semibold transition-colors',
              g.id === groupId ? 'text-white' : 'text-subtle hover:text-obsidian',
            )}
          >
            {g.id === groupId ? (
              <motion.span
                layoutId="module-group-pill"
                className="absolute inset-0 rounded-xl bg-primary-500"
                transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              />
            ) : null}
            <span className="relative">{g.name}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:min-h-[450px] lg:grid-cols-2 lg:items-start lg:gap-16">
        <ul className="divide-y divide-neutral-200 border-y border-neutral-200 lg:self-start">
          {group.modules.map((m) => {
            const open = m.slug === slug;
            return (
              <li key={m.slug}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`showcase-${m.slug}`}
                  onClick={() => setSlug(m.slug)}
                  className="flex w-full items-center gap-4 py-4 text-left"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                      open ? 'bg-primary-500 text-white' : 'bg-primary-50 text-primary-600',
                    )}
                  >
                    <m.Icon size={19} strokeWidth={1.9} />
                  </span>
                  <span className="font-display text-[17px] font-bold tracking-tight text-obsidian md:text-lg">
                    {m.name}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      id={`showcase-${m.slug}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="text-[15px] leading-relaxed text-subtle sm:pl-14">{m.body}</p>
                      <Link
                        href={moduleHref(m.slug)}
                        className="group mb-5 mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary-600 hover:text-primary-700 sm:ml-14"
                      >
                        How it works
                        <span className="sr-only">: {m.name}</span>
                        <ArrowRight
                          size={14}
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <motion.div
          key={slug}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mx-auto w-full max-w-lg lg:max-w-none"
        >
          <ModuleVisual slug={slug} />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
