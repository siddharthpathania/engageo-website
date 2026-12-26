import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { STARTING_PRICE_LABEL } from '@/lib/constants';

/** Starting price only. Details and the quote form live on /pricing. */
export function PricingPreview(): JSX.Element {
  return (
    <SectionWrapper id="pricing" ariaLabel="Pricing">
      <div className="mx-auto max-w-3xl text-center">
        <span className="section-label justify-center">Pricing</span>
        <h2 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tighter text-obsidian md:text-5xl md:leading-[1.1]">
          Plans start at{' '}
          <span className="serif-hero whitespace-nowrap">{STARTING_PRICE_LABEL} a month.</span>
        </h2>
        <p className="mt-5 text-[15px] leading-relaxed text-subtle md:text-base">
          Pay for the services you need and add more later. 14-day free trial.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/pricing#quote"
            className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-7 py-3.5 text-[15px] font-semibold text-surface shadow-glow transition-colors hover:bg-primary-600"
          >
            Get a quote
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center rounded-full border border-neutral-300 bg-surface px-7 py-3.5 text-[15px] font-semibold text-obsidian transition-colors hover:border-obsidian"
          >
            See pricing
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
