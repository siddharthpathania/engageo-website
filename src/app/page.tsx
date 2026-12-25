import type { Metadata } from 'next';
import { BuiltOnStrip } from '@/components/home/BuiltOnStrip';
import { CTASection } from '@/components/home/CTASection';
import { FAQ } from '@/components/home/FAQ';
import { Hero } from '@/components/home/Hero';
import { FounderStrip } from '@/components/home/FounderStrip';
import { HowItWorks } from '@/components/home/HowItWorks';
import { ModulesShowcase } from '@/components/home/ModulesShowcase';
import { PricingPreview } from '@/components/home/PricingPreview';
import { Testimonials } from '@/components/home/Testimonials';
import { ExperienceForm } from '@/components/experience/ExperienceForm';
import { SectionWrapper } from '@/components/shared/SectionWrapper';

const HOME_TITLE =
  'Engageo — Clinic Management Software with an AI Receptionist';
const HOME_DESCRIPTION =
  'Run your clinic from one place: AI receptionist, smart queue, WhatsApp, patient records, billing, inventory, staff and analytics. Built for Indian clinics and hospitals. Live in 47+ practices.';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: '/',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function HomePage(): JSX.Element {
  return (
    <>
      <Hero />
      <BuiltOnStrip />
      <ModulesShowcase />
      <SectionWrapper id="home-experience-form">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <span className="section-label justify-center">Live demo</span>
          <h2 className="mt-5 font-display text-[28px] font-semibold leading-tight tracking-tight text-obsidian md:text-[36px] lg:text-[40px]">
            Talk to Ritu <span className="serif-hero">like a patient would.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[14.5px] leading-relaxed text-subtle md:text-[16px]">
            Enter your details, verify your phone with a one-time code, and Ritu,
            our AI receptionist, calls you back in under 30 seconds.
          </p>
        </div>
        <ExperienceForm />
      </SectionWrapper>
      <HowItWorks />
      <Testimonials />
      <FounderStrip />
      <PricingPreview />
      <FAQ />
      <CTASection />
    </>
  );
}
