import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import CertificationCard from '@/components/ui/CertificationCard';
import QuoteForm from '@/components/forms/QuoteForm';
import { CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'About Us | Al Nawras Steel ME | Sharjah UAE',
  description:
    'Learn about Al Nawras Steel ME, operating since 1986 in Hamriyah Free Zone, Sharjah, UAE with ISO 9001, ISO 14001, and ISO 45001 certifications.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <Header />

      <PageHero
        theme="light"
        badgeText="Est. 1986"
        eyebrow="Corporate Heritage • Hamriyah Free Zone, Sharjah"
        title="Engineering dependability for regional and international industry"
        description="Al Nawras Steel Middle East FZC delivers structural steel fabrication, rig substructures, mud tank systems, and industrial piping under unified ISO management systems."
        primaryCtaText="Request a Quote"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="Explore Services"
        secondaryCtaHref="/services"
        stats={[
          { value: 'Est. 1986', label: 'UAE Operations' },
          { value: 'Plot 1L-28,29', label: 'Hamriyah Free Zone' },
          { value: 'ISO 9001 • 14001 • 45001', label: 'Certified Systems' },
        ]}
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Editorial Company Story + Inquiry Sidebar */}
      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                  <span className="text-accent-red font-semibold">01</span> / Company Profile
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-graphite-900 leading-tight">
                  Established in 1986 in Sharjah, UAE.
                </h2>
                <p className="text-base text-graphite-600 leading-relaxed">
                  At Al Nawras Steel Middle East FZC, we execute structural steel fabrication, piping, mud tank units, and CNC plasma cutting services engineered to meet stringent oilfield, marine, and infrastructure specifications.
                </p>
                <p className="text-base text-graphite-600 leading-relaxed">
                  Our Hamriyah Free Zone facility integrates heavy fabrication bays, overhead cranes, CNC cutting lines, general machining, and an enclosed grit blasting and industrial painting facility.
                </p>
              </div>

              <blockquote className="bg-canvas-warm border-l-2 border-accent-red p-6 sm:p-8 space-y-3">
                <p className="text-base italic text-graphite-800 leading-relaxed">
                  &ldquo;We have built steadily, with quality being our main driving force, and are proud of our reputation as one of the most reliable Fabrication Contractors in the UAE and Middle East.&rdquo;
                </p>
                <footer className="text-xs font-mono font-semibold text-graphite-600">
                  — Shalvin Mendez, CEO, Al Nawras Steel
                </footer>
              </blockquote>

              <div className="space-y-4 pt-6 border-t border-canvas-border">
                <h3 className="text-xl font-semibold tracking-tight text-graphite-900">
                  Skilled Fabrication &amp; Engineering Workforce
                </h3>
                <p className="text-sm sm:text-base text-graphite-500 leading-relaxed">
                  Our teams comprise experienced foremen, fabricators, certified welders, fitters, machine operators, industrial painters, riggers, NDT inspectors, and logistics specialists supporting every stage of production.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-graphite-700">
                  {[
                    '6G Certified Welders (GTAW / SMAW)',
                    'Qualified NDT Inspectors',
                    'Rigging & Crane Supervisors',
                    'SA 2.5 Blasting & Coating Applicators',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 p-3.5 bg-canvas-warm border border-canvas-border"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent-red shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <QuoteForm
                sourcePage="about_page"
                title="Enquire With Our Sharjah Team"
                subtitle="Share your project scope or request facility qualification documentation."
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ISO Certifications */}
      <section className="py-20 sm:py-24 bg-canvas-warm">
        <Container size="lg">
          <SectionHeader
            index="02"
            eyebrow="Management Systems"
            title="Quality, Environmental & Safety Certifications"
            description="Continuous compliance with internationally recognized quality management, environmental, and occupational health and safety standards."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CertificationCard
              code="ISO 9001:2015"
              title="Quality Management System"
              description="Ensuring dimensional precision, material traceability, and NDT compliance across all steel fabrication workflows."
              scope="Structural Steel, Piping & Rig Substructure Manufacturing"
            />
            <CertificationCard
              code="ISO 14001:2015"
              title="Environmental Management System"
              description="Responsible raw material utilization, waste management, and controlled grit blasting operations."
              scope="Plant Surface Treatment & Industrial Operations"
            />
            <CertificationCard
              code="ISO 45001:2018"
              title="Occupational Health & Safety"
              description="Strict site safety protocols, shop-floor safety governance, and certified crane rigging procedures."
              scope="Facility Operations & Onsite Structural Erection"
            />
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
