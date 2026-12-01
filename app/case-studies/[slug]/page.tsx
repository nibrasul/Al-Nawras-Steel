import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import { getCaseStudyBySlug } from '@/lib/content';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const cs = await getCaseStudyBySlug(params.slug);
  if (!cs) return { title: 'Case Study Not Found' };
  return {
    title: `${cs.title} | Case Study | Al Nawras Steel ME`,
    description: cs.description,
  };
}

export default async function SingleCaseStudyPage({ params }: { params: { slug: string } }) {
  const cs = await getCaseStudyBySlug(params.slug);
  if (!cs) notFound();

  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <Header />

      <PageHero
        theme="dark"
        badgeText={cs.category}
        eyebrow="Project Case Study"
        title={cs.title}
        description={cs.description}
        primaryCtaText="Request a Quote"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="All Case Studies"
        secondaryCtaHref="/case-studies"
        breadcrumbs={[
          { label: 'Case Studies', href: '/case-studies' },
          { label: cs.title },
        ]}
      />

      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-10">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-graphite-500 hover:text-graphite-900"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Case Studies</span>
              </Link>

              {cs.challenge && (
                <div className="space-y-3 pt-2 border-t border-canvas-border">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                    <span className="text-accent-red font-semibold">01</span> / Engineering Challenge
                  </div>
                  <p className="text-base text-graphite-700 leading-relaxed">{cs.challenge}</p>
                </div>
              )}

              {cs.solution && (
                <div className="space-y-3 pt-6 border-t border-canvas-border">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                    <span className="text-accent-red font-semibold">02</span> / Fabrication Approach &amp; Solution
                  </div>
                  <p className="text-base text-graphite-700 leading-relaxed">{cs.solution}</p>
                </div>
              )}

              {cs.outcome && (
                <div className="space-y-3 pt-6 border-t border-canvas-border">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                    <span className="text-accent-red font-semibold">03</span> / Verified Outcome
                  </div>
                  <div className="p-6 bg-canvas-warm border border-canvas-border flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-red shrink-0 mt-0.5" />
                    <span className="text-base font-medium text-graphite-900">{cs.outcome}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <QuoteForm
                sourcePage={`case_study_${cs.slug}`}
                title="Enquire About Similar Scope"
                subtitle="Request engineering estimation for comparable steel fabrication requirements."
              />
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
