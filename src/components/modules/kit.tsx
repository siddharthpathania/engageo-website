'use client';

import { animate, motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Building blocks for the product scenes: panels, rows, tags and motion.
 * Everything eases in and out, so movement glides instead of snapping.
 */

export const EASE = [0.45, 0, 0.2, 1] as const;

/** Full-stage layer that crossfades with the others. */
export function Layer({
  on,
  className,
  children,
}: {
  on: boolean;
  className?: string;
  children: ReactNode;
}): JSX.Element {
  return (
    <motion.div
      className={cn('absolute inset-0 flex items-center justify-center p-4 sm:p-6', className)}
      initial={false}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : 10, scale: on ? 1 : 0.98 }}
      transition={{ duration: on ? 0.8 : 0.5, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Fades and lifts its children in place. The space they take never changes. */
export function Reveal({
  on,
  delay = 0,
  className,
  children,
}: {
  on: boolean;
  delay?: number;
  className?: string;
  children: ReactNode;
}): JSX.Element {
  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : 10 }}
      transition={{ duration: on ? 0.8 : 0.35, delay: on ? delay : 0, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Panel({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}): JSX.Element {
  return (
    <div
      className={cn(
        'w-full max-w-[390px] rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(15,13,11,0.04),0_16px_32px_-16px_rgba(15,13,11,0.18)]',
        className,
      )}
    >
      {children}
    </div>
  );
}

const TONES = {
  blue: 'bg-primary-50 text-primary-700',
  green: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-800',
  grey: 'bg-neutral-100 text-neutral-600',
} as const;
export type Tone = keyof typeof TONES;

/** Small status tag. Re-animates whenever its text changes. */
export function Tag({ tone = 'grey', children }: { tone?: Tone; children: string }): JSX.Element {
  return (
    <motion.span
      key={children}
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={cn(
        'inline-flex shrink-0 items-center whitespace-nowrap rounded-md px-2 py-1 text-[12px] font-semibold leading-none',
        TONES[tone],
      )}
    >
      {children}
    </motion.span>
  );
}

export function Initials({
  children,
  className,
}: {
  children: string;
  className?: string;
}): JSX.Element {
  return (
    <span
      className={cn(
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[12px] font-semibold text-neutral-700',
        className,
      )}
    >
      {children}
    </span>
  );
}

export function IconBox({ Icon, tone = 'grey' }: { Icon: LucideIcon; tone?: Tone }): JSX.Element {
  return (
    <span
      className={cn(
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-700',
        TONES[tone],
      )}
    >
      <Icon size={17} strokeWidth={1.9} />
    </span>
  );
}

/** Two-line text used in every list row. */
export function Lines({ title, sub }: { title: string; sub?: string }): JSX.Element {
  return (
    <span className="min-w-0 flex-1">
      <span className="block truncate text-[14px] font-semibold leading-5 text-obsidian">
        {title}
      </span>
      {sub ? <span className="block truncate text-[12px] leading-4 text-subtle">{sub}</span> : null}
    </span>
  );
}

/** Number that counts to its next value. */
export function Count({
  value,
  start = value,
  prefix = '',
  duration = 1.5,
}: {
  value: number;
  /** Where the first count begins. */
  start?: number;
  prefix?: string;
  duration?: number;
}): JSX.Element {
  const [shown, setShown] = useState(start);
  const from = useRef(start);
  useEffect(() => {
    const controls = animate(from.current, value, {
      duration,
      ease: EASE,
      onUpdate: (v) => {
        from.current = v;
        setShown(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [value, duration]);
  return (
    <span className="tabular-nums">
      {prefix}
      {shown.toLocaleString('en-IN')}
    </span>
  );
}

/** Horizontal meter. `value` runs from 0 to 1. */
export function Meter({
  value,
  tone = 'bg-primary-500',
  delay = 0,
}: {
  value: number;
  tone?: string;
  delay?: number;
}): JSX.Element {
  return (
    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
      <motion.span
        className={cn('block h-full rounded-full transition-colors duration-700', tone)}
        style={{ originX: 0 }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: value }}
        transition={{ duration: 1.5, delay, ease: EASE }}
      />
    </span>
  );
}

const WAVE = [0.3, 0.55, 0.85, 0.5, 1, 0.7, 0.4, 0.9, 0.6, 1, 0.45, 0.75, 0.35];

/** Live call audio. */
export function Waveform({ on, tone }: { on: boolean; tone: string }): JSX.Element {
  return (
    <span className="flex h-8 items-center justify-center gap-[3px]">
      {WAVE.map((h, i) => (
        <motion.span
          key={i}
          className={cn(
            'w-[3px] rounded-full transition-colors duration-300',
            on ? tone : 'bg-neutral-300',
          )}
          style={{ height: `${h * 100}%` }}
          initial={false}
          animate={on ? { scaleY: [0.3, 1, 0.45, 0.85, 0.3] } : { scaleY: 0.14 }}
          transition={
            on
              ? { duration: 1.1 + (i % 4) * 0.15, repeat: Infinity, delay: i * 0.05 }
              : { duration: 0.3 }
          }
        />
      ))}
    </span>
  );
}
