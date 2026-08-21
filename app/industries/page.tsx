import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import IndustryCard from '@/components/ui/IndustryCard';
import QuoteForm from '@/components/forms/QuoteForm';
import { prisma } from '@/lib/db';

export const metadata = {
  title: 'Industries Served | Oil & Gas, Marine, Civil Engineering | Al Nawras Steel ME',
  description: 'Specialized steel fabrication solutions for Oil & Gas, Marine, Civil Engineering, Industrial Manufacturing, Construction, and Energy sectors.',
};

export default async function IndustriesPage() {
  const industries = await prisma.industry.findMany();

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title="INDUSTRIES WE SERVE"
        eyebrow="SPECIALIZED SECTOR FABRICATION"
        description="Tailored engineering capabilities, PSL 1 compliance, and ISO-certified steel fabrication for heavy industrial sectors operating across the GCC and Europe."
        badgeText="6 CORE SECTORS"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: '6 SECTORS', label: 'Specialized Expertise' },
          { value: '15,000 m²', label: 'Sharjah Facility' },
          { value: '38+', label: 'Years Experience' },
        ]}
        breadcrumbs={[{ label: 'Industries' }]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="SECTORS"
            eyebrow="TARGET INDUSTRIAL DOMAINS"
            title="SELECT AN INDUSTRY TO EXPLORE"
            titleAccent="CAPABILITIES"
            description="Each sector features custom engineering challenges, verified services, relevant project case studies, and dedicated quotation forms."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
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

      {/* Lead Form CTA */}
      <section className="py-20 bg-industrial-dark border-b border-industrial-border">
        <Container size="md">
          <QuoteForm
            sourcePage="industries_overview"
            title="DISCUSS YOUR SECTOR SPECIFIC FABRICATION SCOPE"
            subtitle="Submit your project drawings or technical requirements to our Sharjah team."
          />
        </Container>
      </section>

      <Footer />
    </div>
  );
}

