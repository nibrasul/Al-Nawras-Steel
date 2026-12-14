import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import Badge from '@/components/ui/Badge';
import { getCaseStudyBySlug } from '@/lib/content';
import { CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const cs = await getCaseStudyBySlug(params.slug);
  if (!cs) return { title: 'Case Study Not Found' };
  return {
    title: `${cs.title} | Case Study`,
    description: cs.description,
  };
}

export default async function SingleCaseStudyPage({ params }: { params: { slug: string } }) {
  const cs = await getCaseStudyBySlug(params.slug);

  if (!cs) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-[#1D2330] font-sans">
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

      <section className="py-16 sm:py-24 bg-white border-b border-[#E4E6EA]">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-10">
              {cs.challenge && (
                <div className="space-y-3">
                  <div className="border-l-2 border-[#C8202F] pl-4">
                    <h2 className="text-xl font-extrabold font-display text-[#001F5B] uppercase">THE ENGINEERING CHALLENGE</h2>
                  </div>
                  <div className="p-6 bg-[#F5F7FA] border border-[#B9C2D3]/60 rounded-sm text-sm text-[#1D2330] leading-relaxed font-sans">
                    {cs.challenge}
                  </div>
                </div>
              )}

              {cs.solution && (
                <div className="space-y-3">
                  <div className="border-l-2 border-[#C8202F] pl-4">
                    <h2 className="text-xl font-extrabold font-display text-[#001F5B] uppercase">FABRICATION APPROACH &amp; SOLUTION</h2>
                  </div>
                  <div className="p-6 bg-[#F5F7FA] border border-[#B9C2D3]/60 rounded-sm text-sm text-[#1D2330] leading-relaxed font-sans">
                    {cs.solution}
                  </div>
                </div>
              )}

              {cs.outcome && (
                <div className="space-y-3">
                  <div className="border-l-2 border-[#C8202F] pl-4">
                    <h2 className="text-xl font-extrabold font-display text-[#001F5B] uppercase">PROJECT OUTCOME &amp; DELIVERABLES</h2>
                  </div>
                  <div className="p-6 bg-[#001F5B] text-white rounded-sm border-l-4 border-[#C8202F] text-sm font-sans font-medium flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#C8202F] shrink-0 mt-0.5" />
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

