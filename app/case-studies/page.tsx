import React from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { prisma } from '@/lib/db';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Project Case Studies | Al Nawras Steel ME Sharjah',
  description: 'Explore verified steel fabrication case studies including TVA Hopper, PSL 1 Substructure Masts, Mud Tank Systems, and High-Pressure Pipe Spools.',
};

export default async function CaseStudiesPage() {
  const caseStudies = await prisma.caseStudy.findMany();

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
            PROJECT MATRIX & CASE STUDY DISCOVERY
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            FEATURED PROJECT CASE STUDIES
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            Showcasing over 30 years of distinct fabrication quality delivered across the Middle East and Europe.
          </p>
        </div>
      </section>

      {/* Project Matrix */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((cs) => (
            <div key={cs.id} className="bg-steel-50 border border-steel-200 rounded overflow-hidden shadow-sm hover:border-brand-orange transition flex flex-col justify-between">
              <div className="p-6 space-y-3">
                <span className="inline-block bg-steel-900 text-brand-orange text-[10px] font-mono font-bold px-2.5 py-1 rounded uppercase">
                  {cs.category}
                </span>
                <h2 className="text-xl font-bold font-mono text-steel-950">{cs.title}</h2>
                <p className="text-xs text-steel-600 leading-relaxed">{cs.description}</p>
                {cs.challenge && (
                  <div className="text-xs text-steel-700 font-medium pt-2">
                    <span className="font-bold text-steel-950 font-mono">Challenge:</span> {cs.challenge}
                  </div>
                )}
              </div>

              <div className="p-6 pt-0">
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="w-full bg-steel-900 hover:bg-brand-orange text-white text-xs font-bold uppercase py-3 px-4 rounded text-center block transition"
                >
                  READ CASE STUDY
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
