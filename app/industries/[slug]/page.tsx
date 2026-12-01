import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import QuoteForm from '@/components/forms/QuoteForm';
import JsonLd from '@/components/seo/JsonLd';
import { getIndustryBySlug, getServices, getCaseStudies } from '@/lib/content';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const industry = await getIndustryBySlug(params.slug);
  if (!industry) return { title: 'Industry Not Found' };
  return {
    title: `${industry.metaTitle} | Al Nawras Steel ME`,
    description: industry.metaDesc,
  };
}

export default async function SingleIndustryPage({ params }: { params: { slug: string } }) {
  const industry = await getIndustryBySlug(params.slug);
  if (!industry) notFound();

  const challenges: string[] = JSON.parse(industry.challenges || '[]');
  const capabilities: string[] = JSON.parse(industry.capabilities || '[]');
  const [services, caseStudies] = await Promise.all([
    getServices(6),
    getCaseStudies(3),
  ]);

  const faqs = [
    {
      question: `What structural steel standards does Al Nawras Steel adhere to for ${industry.title}?`,
      answer: `Al Nawras Steel ME operates under ISO 9001, ISO 14001, and ISO 45001 management systems, adhering to international engineering specifications including API PSL 1 standards where applicable.`,
    },
    {
      question: `Does Al Nawras Steel provide in-house blasting and painting for ${industry.title} structures?`,
      answer: `Yes, our plant in Hamriyah Free Zone, Sharjah features an in-house surface preparation and coating bay capable of SA 2.5 grit blasting and marine/industrial epoxy painting.`,
    },
    {
      question: `How can companies request a quotation for ${industry.title} projects?`,
      answer: `You can submit your fabrication drawings and technical specifications directly via our Request a Quote form or by emailing admin@alnawrassteel.com.`,
    },
  ];

  const videoMap: Record<string, string> = {
    'oil-gas': '/videos/oil-gas.mp4',
    marine: '/videos/marine.mp4',
    'civil-engineering': '/videos/engiering.mp4',
    industrial: '/videos/steel.mp4',
    construction: '/videos/steel.mp4',
    energy: '/videos/oil-gas.mp4',
  };
  const heroVideo = videoMap[params.slug] || '/videos/steel.mp4';

  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <JsonLd type="FAQPage" data={faqs} />
      <Header />

      <PageHero
        theme="dark"
        badgeText="Sector Focus"
        eyebrow="Engineering & Fabrication Solutions"
        title={industry.title}
        description={industry.heroText}
        showVideo={true}
        videoUrl={heroVideo}
        primaryCtaText="Request a Quote"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="All Sectors"
        secondaryCtaHref="/industries"
        stats={[
          { value: 'Est. 1986', label: 'Sharjah, UAE' },
          { value: '3 ISO', label: 'Certified QMS' },
          { value: 'SA 2.5', label: 'In-House Coating' },
        ]}
        breadcrumbs={[
          { label: 'Industries', href: '/industries' },
          { label: industry.title },
        ]}
      />

      {/* Sector Technical Breakdown + Sticky RFQ */}
      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-12">
              {challenges.length > 0 && (
                <div className="space-y-4">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                    <span className="text-accent-red font-semibold">01</span> / Operational Challenges
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-graphite-900">
                    Sector requirements we solve
                  </h2>
                  <div className="divide-y divide-canvas-border border-t border-b border-canvas-border">
                    {challenges.map((ch, idx) => (
                      <div key={idx} className="py-4 flex items-start gap-3 text-sm sm:text-base text-graphite-600">
                        <span className="text-xs font-mono text-accent-red pt-1">0{idx + 1}</span>
                        <span>{ch}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {capabilities.length > 0 && (
                <div className="space-y-4">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                    <span className="text-accent-red font-semibold">02</span> / Specialized Capabilities
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-graphite-900">
                    Fabrication scope for {industry.title}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {capabilities.map((cap, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-canvas-warm border border-canvas-border flex items-start gap-2.5 text-sm text-graphite-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent-red shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                  <span className="text-accent-red font-semibold">03</span> / Applicable Services
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {services.map((srv) => (
                    <Link
                      key={srv.id}
                      href={`/services/${srv.slug}`}
                      className="group p-4 border border-canvas-border hover:border-graphite-900 flex items-center justify-between transition-colors"
                    >
                      <span className="text-sm font-medium text-graphite-900 group-hover:text-accent-red transition-colors">
                        {srv.title}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-graphite-400 group-hover:text-accent-red shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <QuoteForm
                sourcePage={`industry_${industry.slug}`}
                defaultIndustry={industry.title}
                title={`Request ${industry.title} Quote`}
                subtitle="Submit project specifications or tender drawings for this sector."
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Sector FAQs (AEO) */}
      <section className="py-20 sm:py-24 bg-canvas-warm border-b border-canvas-border">
        <Container size="lg">
          <SectionHeader
            index="04"
            eyebrow="Technical FAQ"
            title={`Frequently asked questions for ${industry.title}`}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-canvas-border p-6 space-y-3">
                <h3 className="text-base font-semibold text-graphite-900 leading-snug">
                  {faq.question}
                </h3>
                <p className="text-sm text-graphite-500 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Related Case Studies */}
      {caseStudies.length > 0 && (
        <section className="py-20 bg-white">
          <Container size="lg">
            <SectionHeader
              index="05"
              eyebrow="Related Executions"
              title="Selected case studies"
              actionText="View All Case Studies"
              actionHref="/case-studies"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.id}
                  href={`/case-studies/${cs.slug}`}
                  className="group border border-canvas-border hover:border-graphite-900 p-6 flex flex-col justify-between space-y-4 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-accent-red">
                      {cs.category}
                    </div>
                    <h3 className="text-lg font-semibold text-graphite-900 group-hover:text-accent-red transition-colors">
                      {cs.title}
                    </h3>
                    <p className="text-sm text-graphite-500 line-clamp-2">{cs.description}</p>
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-graphite-700 group-hover:text-accent-red">
                    Inspect Case Study →
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <Footer />
    </div>
  );
}
