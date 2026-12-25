import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { SectionWrapper } from '@/components/shared/SectionWrapper';

const PLANS = [
  { name: 'Solo', audience: '1 clinic', price: '₹7,499', cadence: '/ month' },
  { name: 'Growth', audience: 'Up to 3 clinics', price: '₹22,497', cadence: '/ month' },
  { name: 'Enterprise', audience: 'Hospital chains', price: 'Custom', cadence: '' },
] as const;

/** Prices at a glance. Everything else about the plans lives on /pricing. */
export function PricingPreview(): JSX.Element {
  return (
    <SectionWrapper id="pricing" ariaLabel="Pricing plans">
      <div className="mx-auto max-w-3xl text-center">
        <span className="section-label justify-center">Investment</span>
        <h2 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tighter text-obsidian md:text-5xl md:leading-[1.1]">
          Plans for every <span className="serif-hero">clinic size.</span>
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-subtle md:text-base">
          14-day free trial. No setup fees. No contracts.
        </p>
      </div>

      <dl className="mx-auto mt-10 grid max-w-4xl divide-y divide-neutral-200 rounded-3xl border border-neutral-200 bg-surface shadow-subtle md:grid-cols-3 md:divide-x md:divide-y-0">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className="flex items-center justify-between gap-4 px-6 py-5 md:block md:px-8 md:py-8"
          >
            <dt>
              <span className="block font-display text-lg font-bold tracking-tight text-obsidian">
                {plan.name}
              </span>
              <span className="text-[13px] text-subtle">{plan.audience}</span>
            </dt>
            <dd className="whitespace-nowrap md:mt-5">
              <span className="font-display text-2xl font-bold tracking-tight text-obsidian md:text-3xl">
                {plan.price}
              </span>
              {plan.cadence ? <span className="ml-1.5 text-sm text-subtle">{plan.cadence}</span> : null}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 text-center">
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-surface px-7 py-3.5 text-[15px] font-semibold text-obsidian transition-colors hover:border-obsidian"
        >
          See pricing
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </SectionWrapper>
  );
}
