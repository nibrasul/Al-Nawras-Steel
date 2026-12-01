import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import ProjectCard from '@/components/ui/ProjectCard';
import QuoteForm from '@/components/forms/QuoteForm';
import { getCaseStudies } from '@/lib/content';

export const metadata = {
  title: 'Project Case Studies | Al Nawras Steel ME Sharjah',
  description:
    'Explore steel fabrication case studies including TVA Hopper, PSL 1 Substructure Masts, Mud Tank Systems, and High-Pressure Pipe Spools.',
};

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies();

  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <Header />

      <PageHero
        theme="light"
        badgeText="Project Portfolio"
        eyebrow="Selected Fabrication Executions"
        title="Project case studies"
        description="Documented structural steel, oilfield rig substructure, mud tank, and high-pressure piping executions delivered from our Sharjah facility."
        primaryCtaText="Request a Quote"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: 'Est. 1986', label: 'Sharjah, UAE' },
          { value: 'NDT & QA', label: 'Inspection Controls' },
          { value: '3 ISO', label: 'Certified Systems' },
        ]}
        breadcrumbs={[{ label: 'Case Studies' }]}
      />

      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          <SectionHeader
            index="01"
            eyebrow="Verified Portfolio"
            title="Fabrication case studies"
            description="Inspect engineering challenges, shop-floor fabrication approaches, and verified inspection outcomes."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((cs, i) => (
              <ProjectCard
                key={cs.id}
                slug={cs.slug}
                title={cs.title}
                category={cs.category}
                description={cs.description}
                outcome={cs.outcome}
                imageUrl={cs.imageUrl}
                index={`0${i + 1}`}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24 bg-canvas-warm">
        <Container size="md">
          <QuoteForm
            sourcePage="case_studies_portfolio"
            title="Discuss a Similar Fabrication Scope"
            subtitle="Share your project specifications with our Sharjah estimation team."
          />
        </Container>
      </section>

      <Footer />
    </div>
  );
}
