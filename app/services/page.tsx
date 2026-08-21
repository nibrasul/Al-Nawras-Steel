import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import CapabilityCard from '@/components/ui/CapabilityCard';
import QuoteForm from '@/components/forms/QuoteForm';
import { prisma } from '@/lib/db';

export const metadata = {
  title: 'Steel Fabrication Services | Al Nawras Steel ME Sharjah',
  description: 'Explore 12 verified steel fabrication services including fabrication drawings, substructure masts, mud tank systems, piping solutions, and CNC plasma cutting.',
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany();

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title="VERIFIED FABRICATION SERVICES"
        eyebrow="ENGINEERING & FABRICATION CAPABILITIES"
        description="12 comprehensive steel fabrication solutions executed inside our 15,000 sqm plant in Sharjah, UAE, backed by ISO 9001, ISO 14001, and ISO 45001 management systems."
        badgeText="12 VERIFIED SOLUTIONS"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: '12 SERVICES', label: 'Verified Capabilities' },
          { value: '15,000 m²', label: 'Sharjah Plant Area' },
          { value: '3 ISO', label: 'QMS Certifications' },
        ]}
        breadcrumbs={[{ label: 'Services' }]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="SERVICES"
            eyebrow="FULL SCOPE FABRICATION"
            title="OUR CORE FABRICATION & ENGINEERING"
            titleAccent="SOLUTIONS"
            description="From initial shop drawings detailing to CNC plasma cutting, high-pressure piping, surface preparation, and onsite structural erection."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((srv, i) => (
              <CapabilityCard
                key={srv.id}
                slug={srv.slug}
                title={srv.title}
                description={srv.description}
                process={srv.process}
                materials={srv.materials}
                index={i < 9 ? `0${i + 1}` : `${i + 1}`}
                variant={i < 3 ? 'featured' : 'compact'}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Lead Form CTA */}
      <section className="py-20 bg-industrial-dark border-b border-industrial-border">
        <Container size="md">
          <QuoteForm
            sourcePage="services_overview"
            title="REQUEST A SERVICE QUOTATION"
            subtitle="Submit your engineering specifications or project scope to our Sharjah team."
          />
        </Container>
      </section>

      <Footer />
    </div>
  );
}

