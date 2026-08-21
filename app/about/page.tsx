import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import CertificationCard from '@/components/ui/CertificationCard';
import StatCard from '@/components/ui/StatCard';
import QuoteForm from '@/components/forms/QuoteForm';
import Badge from '@/components/ui/Badge';
import { ShieldCheck, CheckCircle2, Factory, Users, Award } from 'lucide-react';

export const metadata = {
  title: 'About Us | Al Nawras Steel ME | 30+ Years Steel Fabrication UAE',
  description: 'Learn about Al Nawras Steel ME, operating since 1986 in Sharjah, UAE with a 15,000 sqm plant, 150+ professionals, and ISO 9001, ISO 14001, ISO 45001 certifications.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title="ABOUT AL NAWRAS STEEL MIDDLE EAST"
        eyebrow="ENGINEERING EXCELLENCE SINCE 1986"
        description="Driving steel fabrication quality through skilled craftsmanship, certified engineering processes, and state-of-the-art facilities in Hamriyah Free Zone, Sharjah, UAE."
        badgeText="EST. 1986"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="OUR SERVICES"
        secondaryCtaHref="/services"
        stats={[
          { value: '38+ YEARS', label: 'UAE History' },
          { value: '15,000 m²', label: 'Sharjah Plant Area' },
          { value: '150+', label: 'Skilled Workforce' },
        ]}
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Main Content & Company History */}
      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <Badge variant="mono">[OUR HISTORY & HERITAGE]</Badge>
                <h2 className="text-3xl sm:text-4xl font-black font-mono uppercase tracking-tight text-white">
                  30+ YEARS OF INDUSTRIAL DEPENDABILITY
                </h2>
                <p className="text-sm sm:text-base text-industrial-muted leading-relaxed font-sans">
                  At Al Nawras Steel Middle East FZC, we deliver top-quality structural steel fabrication, piping, mud tank units, and CNC plasma cutting services engineered to meeting stringent oilfield and infrastructure specs. Operating since 1986, uncompromising quality has been our cornerstone.
                </p>
                <p className="text-sm sm:text-base text-industrial-muted leading-relaxed font-sans">
                  Our plant in Hamriyah Free Zone, Sharjah spans 15,000 sqm complete with an in-house grit blasting and painting facility, heavy overhead cranes, CNC cutting lines, and precision machining equipment to support complex turnkey projects.
                </p>
              </div>

              {/* CEO Quote Block */}
              <div className="bg-industrial-dark border-l-4 border-industrial-red p-6 sm:p-8 rounded-r-lg space-y-3 shadow-industrial border border-industrial-border/60">
                <blockquote className="text-sm sm:text-base italic text-gray-200 leading-relaxed">
                  &ldquo;We have built steadily, with quality being our main driving force, and are proud of our reputation as one of the most reliable Fabrication Contractors in the UAE and Middle East.&rdquo;
                </blockquote>
                <div className="text-xs font-mono font-bold text-industrial-red-bright uppercase pt-2">
                  — Shalvin Mendez | CEO, Al Nawras Steel
                </div>
              </div>

              {/* Workforce Overview */}
              <div className="space-y-4 pt-4 border-t border-industrial-border">
                <h3 className="text-xl sm:text-2xl font-bold font-mono text-white uppercase">
                  OUR WORKFORCE (150+ SKILLED PROFESSIONALS)
                </h3>
                <p className="text-xs sm:text-sm text-industrial-muted leading-relaxed">
                  Our workforce comprises over 150 highly skilled professionals including proficient foremen, fabricators, certified welders, fitters, machine operators, industrial painters, riggers, store personnel, NDT inspectors, and logistics experts supporting every project stage.
                </p>

                <div className="grid grid-cols-2 gap-4 font-mono text-xs text-gray-300 pt-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-industrial-red-bright shrink-0" />
                    <span>6G Certified Welders (GTAW/SMAW)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-industrial-red-bright shrink-0" />
                    <span>Qualified NDT Inspectors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-industrial-red-bright shrink-0" />
                    <span>Rigging & Crane Supervisors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-industrial-red-bright shrink-0" />
                    <span>Blasting & Coating Applicators</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Lead Capture Form */}
            <div className="lg:col-span-5">
              <QuoteForm sourcePage="about_page" title="ENQUIRE WITH SHARJAH TEAM" />
            </div>
          </div>
        </Container>
      </section>

      {/* ISO Certifications Grid */}
      <section className="py-20 bg-industrial-dark border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="ISO"
            eyebrow="CERTIFIED MANAGEMENT SYSTEMS"
            title="OUR QUALITY STANDARDS &"
            titleAccent="CERTIFICATIONS"
            description="Continuous compliance with internationally recognized quality management, environmental, and occupational safety frameworks."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <CertificationCard
              code="ISO 9001:2015"
              title="Quality Management System"
              description="Ensuring absolute precision, material traceability, and NDT compliance across all steel fabrication workflows."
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
              description="Strict site safety protocols, zero-harm shopfloor policies, and certified crane rigging procedures."
              scope="Facility Maintenance & Onsite Structural Erection"
            />
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}

