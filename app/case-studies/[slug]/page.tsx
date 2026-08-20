import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { prisma } from '@/lib/db';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const cs = await prisma.caseStudy.findUnique({
    where: { slug: params.slug },
  });
  if (!cs) return { title: 'Case Study Not Found' };
  return {
    title: `${cs.title} | Case Study | Al Nawras Steel ME`,
    description: cs.description,
  };
}

export default async function SingleCaseStudyPage({ params }: { params: { slug: string } }) {
  const cs = await prisma.caseStudy.findUnique({
    where: { slug: params.slug },
  });

  if (!cs) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <Link href="/case-studies" className="inline-flex items-center gap-1 text-xs font-mono font-bold text-brand-orange hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" /> BACK TO CASE STUDIES
          </Link>
          <span className="block bg-steel-900 text-brand-orange text-[10px] font-mono font-bold px-2.5 py-1 rounded w-max uppercase">
            {cs.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            {cs.title}
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            {cs.description}
          </p>
        </div>
      </section>

      {/* Narrative */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            {cs.challenge && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold font-mono text-steel-950 uppercase">THE ENGINEERING CHALLENGE</h2>
                <div className="p-4 bg-steel-50 border border-steel-200 rounded text-xs sm:text-sm text-steel-800 leading-relaxed font-medium">
                  {cs.challenge}
                </div>
              </div>
            )}

            {cs.solution && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold font-mono text-steel-950 uppercase">FABRICATION APPROACH & SOLUTION</h2>
                <div className="p-4 bg-steel-50 border border-steel-200 rounded text-xs sm:text-sm text-steel-800 leading-relaxed font-medium">
                  {cs.solution}
                </div>
              </div>
            )}

            {cs.outcome && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold font-mono text-steel-950 uppercase">PROJECT OUTCOME & DELIVERABLES</h2>
                <div className="p-4 bg-green-50 border border-green-200 text-green-950 rounded text-xs sm:text-sm font-bold flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <span>{cs.outcome}</span>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <LeadForm
              sourcePage={`case_study_${cs.slug}`}
              title={`Inquire About Projects Like ${cs.title}`}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
