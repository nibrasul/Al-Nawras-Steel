import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import CaseStudiesFilter from '@/components/case-studies/CaseStudiesFilter';
import { getCaseStudies } from '@/lib/content';

export const metadata = {
  title: 'Project Case Studies',
  description: 'Explore verified steel fabrication case studies including TVA Hopper, PSL 1 Substructure Masts, Mud Tank Systems, and High-Pressure Pipe Spools.',
};

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies();

  return (
    <div className="min-h-screen bg-white text-[#1D2330] font-sans">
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
          { value: '100% PASS', label: 'NDT Inspection' },
          { value: '15,000 m²', label: 'Sharjah Facility' },
          { value: '30+ YEARS', label: 'Industry Leadership' },
        ]}
        breadcrumbs={[{ label: 'Case Studies' }]}
      />

      <section className="py-16 sm:py-24 bg-white border-b border-[#E4E6EA]">
        <Container size="lg">
          <SectionHeader
            eyebrow="VERIFIED EXECUTIONS"
            title="FEATURED FABRICATION"
            titleAccent="PROJECTS"
            description="Inspect completed structural mast fabrications, shop-floor mock assemblies, mud tank units, and high-pressure pipe spools."
            theme="light"
          />

          <CaseStudiesFilter items={caseStudies} />
        </Container>
      </section>

      <Footer />
    </div>
  );
}

