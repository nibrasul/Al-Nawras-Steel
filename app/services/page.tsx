import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import CapabilityCard from '@/components/ui/CapabilityCard';
import QuoteForm from '@/components/forms/QuoteForm';
import { getServices } from '@/lib/content';

export const metadata = {
  title: 'Steel Fabrication Services | Al Nawras Steel ME Sharjah',
  description:
    'Explore 12 steel fabrication services including fabrication drawings, substructure masts, mud tank systems, piping solutions, and CNC plasma cutting.',
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <Header />

      <PageHero
        theme="light"
        badgeText="12 Core Services"
        eyebrow="Engineering & Manufacturing Capabilities"
        title="Fabrication services and capabilities"
        description="End-to-end steel fabrication executed inside our Hamriyah Free Zone plant in Sharjah, UAE under ISO 9001, ISO 14001, and ISO 45001 management systems."
        primaryCtaText="Request a Quote"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: '12 Services', label: 'Core Capabilities' },
          { value: '3 ISO', label: 'Certified Systems' },
          { value: 'Est. 1986', label: 'Sharjah, UAE' },
        ]}
        breadcrumbs={[{ label: 'Services' }]}
      />

      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          <SectionHeader
            index="01"
            eyebrow="Full Fabrication Scope"
            title="Core engineering & manufacturing solutions"
            description="From shop-floor detailing and CNC plasma cutting to high-pressure piping, SA 2.5 surface preparation, and onsite structural erection."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv, i) => (
              <CapabilityCard
                key={srv.id}
                slug={srv.slug}
                title={srv.title}
                description={srv.description}
                process={srv.process}
                materials={srv.materials}
                index={i < 9 ? `0${i + 1}` : `${i + 1}`}
                variant={i === 0 ? 'featured' : 'compact'}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24 bg-canvas-warm">
        <Container size="md">
          <QuoteForm
            sourcePage="services_overview"
            title="Request a Service Quotation"
            subtitle="Select your required fabrication scope or attach engineering requirements."
          />
        </Container>
      </section>

      <Footer />
    </div>
  );
}
