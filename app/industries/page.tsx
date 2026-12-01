import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import IndustryCard from '@/components/ui/IndustryCard';
import QuoteForm from '@/components/forms/QuoteForm';
import { getIndustries } from '@/lib/content';

export const metadata = {
  title: 'Industries Served | Oil & Gas, Marine, Steel Structures | Al Nawras Steel ME',
  description:
    'Specialized steel fabrication solutions for Steel Structures, Marine Engineering, Oil & Gas, and Heavy Industrial Machine Manufacturing.',
};

export default async function IndustriesPage() {
  const industries = await getIndustries(true);

  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <Header />

      <PageHero
        theme="light"
        badgeText="4 Core Sectors"
        eyebrow="Specialized Sector Fabrication"
        title="Industries we serve"
        description="Tailored engineering capabilities, PSL 1 compliance, and ISO-certified steel fabrication for core industrial sectors."
        primaryCtaText="Request a Quote"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: '4 Sectors', label: 'Core Focus' },
          { value: '3 ISO', label: 'Certified Systems' },
          { value: 'Est. 1986', label: 'Sharjah, UAE' },
        ]}
        breadcrumbs={[{ label: 'Industries' }]}
      />

      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          <SectionHeader
            index="01"
            eyebrow="Target Industrial Domains"
            title="Select a sector to explore capabilities"
            description="Each sector page outlines key operating challenges, applicable fabrication services, and direct quotation intake."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industries.map((ind, i) => (
              <IndustryCard
                key={ind.id}
                slug={ind.slug}
                title={ind.title}
                description={ind.metaDesc}
                index={`0${i + 1}`}
                capabilities={JSON.parse(ind.capabilities || '[]')}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24 bg-canvas-warm">
        <Container size="md">
          <QuoteForm
            sourcePage="industries_overview"
            title="Sector-Specific Fabrication Inquiry"
            subtitle="Select your industry sector and attach your scope details for engineering review."
          />
        </Container>
      </section>

      <Footer />
    </div>
  );
}
