import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import Badge from '@/components/ui/Badge';
import { prisma } from '@/lib/db';
import { CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';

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
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title={cs.title}
        eyebrow={`PROJECT CASE STUDY: ${cs.category.toUpperCase()}`}
        description={cs.description}
        badgeText={cs.category}
        bgImage={cs.imageUrl || '/images/hero-bg.jpg'}
        showVideo={true}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="VIEW ALL PROJECTS"
        secondaryCtaHref="/case-studies"
        breadcrumbs={[
          { label: 'Case Studies', href: '/case-studies' },
          { label: cs.title },
        ]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-10">
              {cs.challenge && (
                <div className="space-y-4">
                  <div className="border-l-2 border-industrial-red pl-4">
                    <h2 className="text-xl font-bold font-mono text-white uppercase">THE ENGINEERING CHALLENGE</h2>
                  </div>
                  <div className="p-6 bg-industrial-dark border border-industrial-border rounded-lg text-xs sm:text-sm text-gray-200 leading-relaxed font-sans shadow-industrial-subtle">
                    {cs.challenge}
                  </div>
                </div>
              )}

              {cs.solution && (
                <div className="space-y-4">
                  <div className="border-l-2 border-industrial-red pl-4">
                    <h2 className="text-xl font-bold font-mono text-white uppercase">FABRICATION APPROACH & SOLUTION</h2>
                  </div>
                  <div className="p-6 bg-industrial-dark border border-industrial-border rounded-lg text-xs sm:text-sm text-gray-200 leading-relaxed font-sans shadow-industrial-subtle">
                    {cs.solution}
                  </div>
                </div>
              )}

              {cs.outcome && (
                <div className="space-y-4">
                  <div className="border-l-2 border-industrial-red pl-4">
                    <h2 className="text-xl font-bold font-mono text-white uppercase">PROJECT OUTCOME & DELIVERABLES</h2>
                  </div>
                  <div className="p-6 bg-industrial-dark border border-industrial-red/50 text-white rounded-lg text-xs sm:text-sm font-mono font-bold flex items-start gap-3 shadow-industrial">
                    <CheckCircle2 className="w-5 h-5 text-industrial-red-bright shrink-0 mt-0.5" />
                    <span>{cs.outcome}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <QuoteForm
                  sourcePage={`case_study_${cs.slug}`}
                  title={`INQUIRE ABOUT PROJECTS LIKE THIS`}
                  subtitle={`Submit your engineering requirements for similar ${cs.category} fabrication.`}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}

