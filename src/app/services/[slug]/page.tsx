import { ArrowLeft, Check, ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTASection } from '@/components/home/CTASection';
import { MissedCallCalculator } from '@/components/modules/MissedCallCalculator';
import { ModuleVisual } from '@/components/modules/ModuleVisual';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { ALL_MODULES, MODULE_GROUPS, moduleHref, type ModuleSlug } from '@/lib/modules';

type ServicePageProps = { params: { slug: string } };

function findModule(slug: string) {
  const group = MODULE_GROUPS.find((g) => g.modules.some((m) => m.slug === slug));
  const mod = group?.modules.find((m) => m.slug === slug);
  return group && mod ? { group, mod } : null;
}

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: ModuleSlug }> {
  return ALL_MODULES.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const found = findModule(params.slug);
  if (!found) return { title: 'Service not found' };
  const { mod } = found;
  const url = moduleHref(mod.slug);
  return {
    title: `${mod.name} for Clinics`,
    description: mod.body,
    alternates: { canonical: url },
    openGraph: { title: `${mod.name} | Engageo`, description: mod.body, url, type: 'website' },
    twitter: { card: 'summary_large_image', title: `${mod.name} | Engageo`, description: mod.body },
  };
}

export default function ServicePage({ params }: ServicePageProps): JSX.Element {
  const found = findModule(params.slug);
  if (!found) notFound();
  const { group, mod: m } = found;
  const related = group.modules.filter((x) => x.slug !== m.slug);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
          { name: m.name, href: moduleHref(m.slug) },
        ]}
      />

      <SectionWrapper id="service-hero" className="pb-12 pt-10 md:pb-16 md:pt-14">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-subtle hover:text-primary-600"
        >
          <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
          All services
        </Link>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="flex items-center gap-2.5 text-[15px] font-semibold text-obsidian">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600"
              >
                <m.Icon size={18} strokeWidth={1.9} />
              </span>
              {m.name}
            </p>
            <span className="section-label mt-6">{group.name}</span>
            <h1 className="mt-4 text-balance font-display text-[40px] font-bold leading-[1.05] tracking-tighter text-obsidian md:text-6xl">
              {m.headline}
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-subtle md:text-lg">{m.body}</p>
          </div>
          <ScrollReveal distance={32} className="mx-auto w-full max-w-lg">
            <ModuleVisual slug={m.slug} />
          </ScrollReveal>
        </div>
      </SectionWrapper>

      <SectionWrapper id="what-it-does" className="bg-sand/40">
        <h2 className="font-display text-3xl font-bold tracking-tighter text-obsidian md:text-4xl">
          What it <span className="serif-hero">does.</span>
        </h2>
        <dl className="mt-10 grid gap-6 sm:grid-cols-2">
          {m.features.map((f) => (
            <div key={f.label} className="rounded-2xl border border-neutral-200 bg-surface p-6">
              <dt className="flex items-start gap-2 text-[16px] font-semibold text-obsidian">
                <Check size={16} strokeWidth={2.5} aria-hidden="true" className="mt-1 shrink-0 text-primary-500" />
                {f.label}
              </dt>
              <dd className="ml-6 mt-1 text-[14px] leading-relaxed text-subtle">{f.detail}</dd>
            </div>
          ))}
        </dl>
      </SectionWrapper>

      {m.slug === 'ai-receptionist' && (
        <SectionWrapper id="missed-call-calculator" ariaLabel="Missed-call calculator">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tighter text-obsidian md:text-4xl">
              What are missed calls <span className="serif-hero">costing you?</span>
            </h2>
          </div>
          <MissedCallCalculator className="mt-10" />
        </SectionWrapper>
      )}

      {related.length > 0 && (
        <SectionWrapper id="related" className={m.slug === 'ai-receptionist' ? 'bg-sand/40' : undefined}>
          <h2 className="font-display text-2xl font-bold tracking-tight text-obsidian md:text-3xl">
            Also in <span className="serif-hero">{group.name.toLowerCase()}</span>
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={moduleHref(r.slug)}
                  className="group flex h-full flex-col rounded-2xl border border-neutral-200 bg-surface p-6 transition-colors hover:border-primary-300"
                >
                  <span className="flex items-center gap-2.5 text-[15px] font-semibold text-obsidian">
                    <r.Icon size={18} strokeWidth={1.9} aria-hidden="true" className="text-primary-500" />
                    {r.name}
                  </span>
                  <span className="mt-2 text-[14px] leading-relaxed text-subtle">{r.short}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-primary-600">
                    Learn more
                    <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </SectionWrapper>
      )}

      <CTASection />
    </>
  );
}
