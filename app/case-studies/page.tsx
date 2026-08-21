import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import ProjectCard from '@/components/ui/ProjectCard';
import { prisma } from '@/lib/db';

export const metadata = {
  title: 'Project Case Studies | Al Nawras Steel ME Sharjah',
  description: 'Explore verified steel fabrication case studies including TVA Hopper, PSL 1 Substructure Masts, Mud Tank Systems, and High-Pressure Pipe Spools.',
};

export default async function CaseStudiesPage() {
  const caseStudies = await prisma.caseStudy.findMany();

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title="FEATURED PROJECT CASE STUDIES"
        eyebrow="PROVEN ENGINEERING TRACK RECORD"
        description="Showcasing over 30 years of distinct fabrication quality delivered across oil & gas, marine, piping, and industrial sectors."
        badgeText="PROJECT MATRIX"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: '50+ PROJECTS', label: 'Delivered Regionally' },
          { value: '100% PASS', label: 'NDT Inspection' },
          { value: '38+ YEARS', label: 'Industry Leadership' },
        ]}
        breadcrumbs={[{ label: 'Case Studies' }]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="CASE STUDIES"
            eyebrow="VERIFIED EXECUTIONS"
            title="FEATURED FABRICATION"
            titleAccent="PROJECTS"
            description="Inspect completed structural mast fabrications, shop-floor mock assemblies, mud tank units, and high-pressure pipe spools."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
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

      <Footer />
    </div>
  );
}

