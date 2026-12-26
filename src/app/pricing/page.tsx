import { ArrowDown, Check } from 'lucide-react';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { CTASection } from '@/components/home/CTASection';
import { PricingFAQ } from '@/components/pricing/PricingFAQ';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { STARTING_PRICE_LABEL } from '@/lib/constants';

const PRICING_TITLE = 'Pricing — Clinic Management Software';
const PRICING_DESCRIPTION =
  'Engageo starts at ₹999 a month. Choose the services your clinic needs, pay only for those, and add more later. 14-day free trial.';

export const metadata: Metadata = {
  title: { absolute: `${PRICING_TITLE} | Engageo` },
  description: PRICING_DESCRIPTION,
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: `${PRICING_TITLE} | Engageo`,
    description: PRICING_DESCRIPTION,
    url: '/pricing',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PRICING_TITLE} | Engageo`,
    description: PRICING_DESCRIPTION,
  },
};

const HOW_IT_WORKS = [
  { title: 'Pick what you need today', detail: 'One service is enough to start.' },
  { title: 'Add services when you want', detail: 'Each one you add raises the monthly price.' },
  { title: 'Know the total first', detail: 'We send you the full price before you pay anything.' },
] as const;

export default function PricingPage(): JSX.Element {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Pricing', href: '/pricing' },
        ]}
      />

      {/* Page hero */}
      <SectionWrapper id="pricing-hero" className="pt-10 md:pt-14">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label justify-center">Pricing</span>
          <h1 className="mt-6 font-display text-[44px] font-bold leading-[1.05] tracking-tighter text-obsidian md:text-6xl lg:text-[72px]">
            Pay for what your <span className="serif-hero">clinic needs.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-relaxed text-subtle md:text-lg">
            Start small. The price goes up only when you add more services.
          </p>
        </div>
      </SectionWrapper>

      {/* Starting price */}
      <SectionWrapper id="pricing-plan" className="pt-0 md:pt-0">
        <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-neutral-200 bg-surface shadow-subtle md:grid-cols-2 md:divide-x md:divide-neutral-200">
          <div className="border-b border-neutral-200 p-7 md:border-b-0 md:p-10">
            <h2 className="text-[15px] font-semibold text-obsidian">Plans start at</h2>
            <p className="mt-3 whitespace-nowrap">
              <span className="font-display text-6xl font-bold tracking-tighter text-obsidian md:text-7xl">
                {STARTING_PRICE_LABEL}
              </span>
              <span className="ml-2 text-[15px] text-subtle">a month</span>
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-subtle">
              14-day free trial. No credit card needed.
            </p>
            <a
              href="#quote"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 px-6 py-3.5 text-[15px] font-semibold text-surface shadow-glow transition-colors hover:bg-primary-600"
            >
              Choose your services
              <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
          <ul className="flex flex-col justify-center gap-6 p-7 md:p-10">
            {HOW_IT_WORKS.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <Check size={18} strokeWidth={2.5} aria-hidden="true" className="mt-0.5 shrink-0 text-primary-500" />
                <div>
                  <p className="text-[16px] font-semibold leading-snug text-obsidian">{item.title}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-subtle">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      {/* Quote */}
      <SectionWrapper id="quote" ariaLabel="Get a quote" className="scroll-mt-16 bg-sand/40">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tighter text-obsidian md:text-5xl">
              Choose your <span className="serif-hero">services.</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-subtle md:text-base">
              Tell us what you need and we will send you the monthly total.
            </p>
          </div>
          <div className="mt-10 rounded-3xl border border-neutral-200 bg-surface p-6 shadow-subtle md:p-10">
            <ContactForm mode="quote" />
          </div>
        </div>
      </SectionWrapper>

      {/* Pricing FAQ */}
      <SectionWrapper id="pricing-faq">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label justify-center">Pricing questions</span>
          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tighter text-obsidian md:text-5xl lg:text-[56px]">
            Before you sign up.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-subtle md:text-base">
            How the trial, billing, extra calls and WhatsApp fees work.
          </p>
        </div>

        <div className="mt-14 md:mt-18">
          <PricingFAQ />
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}
