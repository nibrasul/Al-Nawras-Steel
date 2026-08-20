import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { prisma } from '@/lib/db';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const industry = await prisma.industry.findUnique({
    where: { slug: params.slug },
  });
  if (!industry) return { title: 'Industry Not Found' };
  return {
    title: industry.metaTitle,
    description: industry.metaDesc,
  };
}

export default async function SingleIndustryPage({ params }: { params: { slug: string } }) {
  const industry = await prisma.industry.findUnique({
    where: { slug: params.slug },
  });

  if (!industry) {
    notFound();
  }

  const challenges = JSON.parse(industry.challenges || '[]');
  const capabilities = JSON.parse(industry.capabilities || '[]');

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
            INDUSTRY LANDING PAGE
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            {industry.title}
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            {industry.heroText}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            {/* Sector Challenges */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">SECTOR CHALLENGES</h2>
              <div className="space-y-3">
                {challenges.map((c: string, i: number) => (
                  <div key={i} className="p-4 bg-steel-50 border border-steel-200 rounded flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-steel-800 font-medium">{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Relevant Capabilities */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">AL NAWRAS CAPABILITIES</h2>
              <div className="space-y-3">
                {capabilities.map((cap: string, i: number) => (
                  <div key={i} className="p-4 bg-white border-l-4 border-brand-orange shadow-sm border border-steel-200 rounded text-xs sm:text-sm text-steel-900 font-bold font-mono">
                    {cap}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-steel-950 text-white rounded border-l-4 border-brand-orange space-y-2">
              <h4 className="text-sm font-bold font-mono uppercase">VERIFIED CERTIFICATIONS & QUALITY CONTROL</h4>
              <p className="text-xs text-steel-300">
                Backed by ISO 9001, ISO 14001, ISO 45001, 15,000 sqm plant capacity, and 150+ skilled professionals in Sharjah, UAE.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LeadForm
              sourcePage={`industry_${industry.slug}`}
              defaultIndustry={industry.title}
              title={`Discuss Your ${industry.title} Project`}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
