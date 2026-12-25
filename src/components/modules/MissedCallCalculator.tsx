'use client';

import { ArrowDown, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CTA } from '@/lib/constants';
import { cn } from '@/lib/utils';

/** Solo plan, monthly. Keep in step with the pricing page. */
const ENGAGEO_MONTHLY = 7_499;
const WEEKS_PER_MONTH = 4.33;

function AnimatedNumber({ value, prefix = '' }: { value: number; prefix?: string }): JSX.Element {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const startTime = performance.now();
    let raf = 0;
    const tick = (now: number): void => {
      const p = Math.min((now - startTime) / 500, 1);
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setDisplay(Math.round(start + (value - start) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else prevRef.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span>
      {prefix}
      {display.toLocaleString('en-IN')}
    </span>
  );
}

function Slider({
  id,
  value,
  min,
  max,
  step,
  onChange,
  label,
  format,
}: {
  id: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (next: number) => void;
  label: string;
  format: (n: number) => string;
}): JSX.Element {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-mono text-[11px] font-semibold uppercase tracking-widest text-subtle">
          {label}
        </label>
        <span className="font-display text-xl font-bold tracking-tight text-obsidian">
          {format(value)}
        </span>
      </div>
      <div className="relative h-2 rounded-full border border-neutral-200 bg-neutral-100">
        <div className="absolute left-0 top-0 h-full rounded-full bg-primary-500" style={{ width: `${pct}%` }} />
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
        />
        <div
          className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary-600 bg-surface shadow-subtle"
          style={{ left: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/**
 * Missed-call calculator for the AI Receptionist. Every input is the clinic's
 * own estimate, including how many recovered calls turn into a visit, so the
 * result makes no claim about Engageo's performance.
 */
export function MissedCallCalculator({ className }: { className?: string }): JSX.Element {
  const [missedPerWeek, setMissedPerWeek] = useState(20);
  const [visitValue, setVisitValue] = useState(1500);
  const [bookedPct, setBookedPct] = useState(40);

  const monthlyMissed = Math.round(missedPerWeek * WEEKS_PER_MONTH);
  const monthlyLoss = monthlyMissed * visitValue;
  const recovered = Math.round((monthlyLoss * bookedPct) / 100);
  const net = recovered - ENGAGEO_MONTHLY;

  return (
    <div
      id="calculator"
      className={cn(
        'scroll-mt-24 overflow-hidden rounded-3xl border border-neutral-200 bg-surface shadow-subtle',
        className,
      )}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-neutral-200">
        <div className="space-y-8 border-b border-neutral-200 p-6 md:p-10 lg:border-b-0">
          <div>
            <span className="section-label">Missed-call calculator</span>
            <p className="mt-4 text-[14px] leading-relaxed text-subtle">
              Move the sliders to match your clinic.
            </p>
          </div>
          <Slider
            id="calc-missed"
            label="Missed calls per week"
            value={missedPerWeek}
            min={5}
            max={150}
            step={1}
            onChange={setMissedPerWeek}
            format={(n) => `${n}`}
          />
          <Slider
            id="calc-value"
            label="Average value of one visit"
            value={visitValue}
            min={300}
            max={50_000}
            step={100}
            onChange={setVisitValue}
            format={(n) => `₹${n.toLocaleString('en-IN')}`}
          />
          <Slider
            id="calc-booked"
            label="Answered calls that become a visit"
            value={bookedPct}
            min={10}
            max={80}
            step={5}
            onChange={setBookedPct}
            format={(n) => `${n}%`}
          />
        </div>

        <div className="flex flex-col justify-between gap-6 p-6 md:gap-8 md:p-10">
          <div className="space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-subtle">Value of missed calls each month</span>
            <div className="font-display text-4xl font-bold leading-none tracking-tighter text-obsidian md:text-5xl">
              <AnimatedNumber value={monthlyLoss} prefix="₹" />
            </div>
            <p className="text-[13px] text-subtle">
              {monthlyMissed.toLocaleString('en-IN')} calls × ₹{visitValue.toLocaleString('en-IN')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-neutral-200" />
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-primary-200 bg-primary-50 text-primary-600">
              <ArrowDown size={12} strokeWidth={2} aria-hidden="true" />
            </div>
            <div className="h-px flex-1 bg-neutral-200" />
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary-600">If Ritu answers them</span>
            <div className="text-gradient py-1 font-display text-4xl font-bold leading-none tracking-tighter md:text-5xl">
              <AnimatedNumber value={recovered} prefix="₹" />
            </div>
            <p className="text-[13px] leading-relaxed text-subtle">
              After the Solo plan (₹{ENGAGEO_MONTHLY.toLocaleString('en-IN')}/month):{' '}
              <span className={cn('font-semibold', net >= 0 ? 'text-obsidian' : 'text-error-600')}>
                {net < 0 ? '−' : ''}₹{Math.abs(net).toLocaleString('en-IN')}
              </span>
            </p>
          </div>

          <div>
            <a
              href={CTA.audit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 px-5 py-3.5 text-sm font-semibold text-surface shadow-glow transition-all hover:bg-primary-600 active:scale-[0.98]"
            >
              Talk to us about your numbers
              <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
            <p className="mt-3 text-center text-[12px] text-subtle">
              An estimate from your own numbers, not a promise.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
