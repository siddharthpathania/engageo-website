import { Check, ChevronRight, X } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CTASection } from '@/components/home/CTASection';
import { MissedCallCalculator } from '@/components/modules/MissedCallCalculator';
import { ModuleVisual } from '@/components/modules/ModuleVisual';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { JsonLd } from '@/components/seo/StructuredData';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { ALL_MODULES, MODULE_GROUPS, moduleHref } from '@/lib/modules';
import { absoluteUrl, cn } from '@/lib/utils';

const SERVICES_TITLE = 'Clinic Management Software & AI Receptionist';
const SERVICES_DESCRIPTION =
  'Twelve services for Indian clinics and hospitals: AI receptionist, smart queue, WhatsApp automation, patient records, billing, inventory, staff, analytics and marketing.';

export const metadata: Metadata = {
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  alternates: { canonical: '/services' },
  openGraph: {
    title: `${SERVICES_TITLE} | Engageo`,
    description: SERVICES_DESCRIPTION,
    url: '/services',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SERVICES_TITLE} | Engageo`,
    description: SERVICES_DESCRIPTION,
  },
};

type ComparisonRow = {
  label: string;
  without: string;
  with: string;
};

const COMPARISON: readonly ComparisonRow[] = [
  {
    label: 'A call at 8:47 PM',
    without: 'Rings out. The patient tries another clinic.',
    with: 'Ritu answers and books the appointment.',
  },
  {
    label: 'The waiting room',
    without: 'Paper tokens and “how much longer?”',
    with: 'Patients wait at home and leave when Engageo tells them to.',
  },
  {
    label: 'A returning patient',
    without: 'Someone searches for the old file.',
    with: 'History, reports and prescriptions open together.',
  },
  {
    label: 'A missed appointment',
    without: 'The slot is empty and nobody follows up.',
    with: 'A WhatsApp message offers a new time.',
  },
  {
    label: 'Unpaid bills',
    without: 'Written in a register, easy to forget.',
    with: 'Listed as outstanding dues until they are paid.',
  },
  {
    label: 'Medicine stock',
    without: 'You find out when the shelf is empty.',
    with: 'The count updates and warns you early.',
  },
  {
    label: 'More than one branch',
    without: 'Call every manager for the day’s numbers.',
    with: 'Open one dashboard.',
  },
];

export default function ServicesPage(): JSX.Element {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
        ]}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Engageo services',
          itemListElement: ALL_MODULES.map((m, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: m.name,
            description: m.body,
            url: absoluteUrl(moduleHref(m.slug)),
          })),
        }}
      />

      {/* Page hero */}
      <SectionWrapper id="services-hero" className="pb-12 pt-10 md:pb-16 md:pt-14">
        <div className="max-w-3xl">
          <span className="section-label">Services</span>
          <h1 className="mt-6 font-display text-[44px] font-bold leading-[1.05] tracking-tighter text-obsidian md:text-6xl lg:text-[72px]">
            Everything your <span className="serif-hero">clinic runs on.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-subtle md:text-lg">
            From the first phone call to the final bill, Engageo connects the
            work your team does all day. Here is what each part does, in plain
            words.
          </p>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-8 border-t border-neutral-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {MODULE_GROUPS.map((group) => (
            <nav key={group.id} aria-label={`${group.name} services`}>
              <h2 className="font-display text-[16px] font-semibold text-obsidian">{group.name}</h2>
              <ul className="mt-2">
                {group.modules.map((m) => (
                  <li key={m.slug}>
                    <a
                      href={`#${m.slug}`}
                      className="flex min-h-10 items-center gap-2.5 text-[14px] text-subtle transition-colors hover:text-primary-600"
                    >
                      <m.Icon size={16} strokeWidth={1.9} aria-hidden="true" className="text-primary-500" />
                      {m.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </SectionWrapper>

      {/* Modules, grouped by the part of the clinic they help */}
      {MODULE_GROUPS.map((group, groupIndex) => (
        <SectionWrapper
          key={group.id}
          id={group.id}
          animate={false}
          ariaLabel={`${group.name} services`}
          className={cn('scroll-mt-16', groupIndex % 2 === 0 && 'bg-sand/40')}
        >
          <ScrollReveal className="max-w-2xl">
            <span className="section-label">{group.name}</span>
            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tighter text-obsidian md:text-5xl">
              {group.headline}
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-subtle md:text-lg">{group.body}</p>
          </ScrollReveal>

          <div className="mt-14 space-y-20 md:mt-18 md:space-y-28">
            {group.modules.map((m, i) => (
              <article
                key={m.slug}
                id={m.slug}
                className="grid scroll-mt-24 items-center gap-9 lg:grid-cols-2 lg:gap-20"
              >
                <ScrollReveal className={cn(i % 2 === 1 && 'lg:order-2')}>
                  <p className="flex items-center gap-2.5 text-[15px] font-semibold text-obsidian">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"
                    >
                      <m.Icon size={18} strokeWidth={1.9} />
                    </span>
                    {m.name}
                  </p>
                  <h3 className="mt-5 text-balance font-display text-[28px] font-bold leading-[1.15] tracking-tight text-obsidian md:text-[34px]">
                    {m.headline}
                  </h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-subtle">{m.body}</p>
                  <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    {m.features.map((f) => (
                      <div key={f.label}>
                        <dt className="flex items-start gap-2 text-[15px] font-semibold text-obsidian">
                          <Check
                            size={16}
                            strokeWidth={2.5}
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-primary-500"
                          />
                          {f.label}
                        </dt>
                        <dd className="ml-6 mt-0.5 text-[14px] leading-relaxed text-subtle">{f.detail}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href={moduleHref(m.slug)}
                    className="mt-7 inline-flex items-center gap-1 text-[14px] font-semibold text-primary-600 hover:text-primary-700"
                  >
                    More about {m.name}
                    <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </ScrollReveal>
                <ScrollReveal
                  distance={32}
                  delay={0.1}
                  className={cn('mx-auto w-full max-w-lg', i % 2 === 1 && 'lg:order-1')}
                >
                  <ModuleVisual slug={m.slug} />
                </ScrollReveal>
                {m.slug === 'ai-receptionist' && <MissedCallCalculator className="lg:col-span-2" />}
              </article>
            ))}
          </div>
        </SectionWrapper>
      ))}

      {/* Comparison table */}
      <SectionWrapper id="comparison" className="bg-sand/40">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tighter text-obsidian md:text-5xl lg:text-[56px]">
            Without Engageo vs.{' '}
            <span className="serif-hero">with Engageo.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-subtle md:text-base">
            The same ordinary day, with and without one system behind it.
          </p>
        </div>

        <div className="mt-14 md:mt-18">
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-2xl border border-neutral-200 bg-surface shadow-subtle md:block">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/60">
                  <th className="w-[28%] px-6 py-4 font-display text-[13px] font-semibold uppercase tracking-widest text-subtle">
                    Scenario
                  </th>
                  <th className="w-[36%] px-6 py-4 font-display text-[13px] font-semibold uppercase tracking-widest text-error-600">
                    Without Engageo
                  </th>
                  <th className="w-[36%] px-6 py-4 font-display text-[13px] font-semibold uppercase tracking-widest text-primary-600">
                    With Engageo
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, index) => (
                  <tr
                    key={row.label}
                    className={
                      index === COMPARISON.length - 1
                        ? ''
                        : 'border-b border-neutral-200'
                    }
                  >
                    <td className="px-6 py-5 font-display text-[14px] font-semibold text-obsidian">
                      {row.label}
                    </td>
                    <td className="px-6 py-5 text-[14px] leading-relaxed text-obsidian/70">
                      <span className="inline-flex items-start gap-2">
                        <X
                          size={14}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-error-500"
                        />
                        {row.without}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-[14px] leading-relaxed text-obsidian">
                      <span className="inline-flex items-start gap-2">
                        <Check
                          size={14}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-primary-500"
                        />
                        {row.with}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked cards */}
          <ul className="space-y-4 md:hidden">
            {COMPARISON.map((row) => (
              <li
                key={row.label}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-surface"
              >
                <div className="border-b border-neutral-200 bg-neutral-50/60 px-5 py-3">
                  <p className="font-display text-[13px] font-semibold uppercase tracking-widest text-obsidian">
                    {row.label}
                  </p>
                </div>
                <div className="divide-y divide-neutral-200">
                  <div className="px-5 py-4">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-error-600">
                      Without Engageo
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-obsidian/70">
                      {row.without}
                    </p>
                  </div>
                  <div className="px-5 py-4">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-primary-600">
                      With Engageo
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-obsidian">
                      {row.with}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 rounded-full border border-obsidian bg-transparent px-6 py-3 text-[13px] font-semibold text-obsidian transition-all hover:bg-obsidian hover:text-surface"
          >
            See pricing
            <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
          </Link>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-obsidian hover:text-primary-600"
          >
            Follow a patient visit
            <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}
