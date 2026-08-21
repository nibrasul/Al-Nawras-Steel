import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import QuoteForm from '@/components/forms/QuoteForm';
import Badge from '@/components/ui/Badge';
import JsonLd from '@/components/seo/JsonLd';
import { prisma } from '@/lib/db';
import { CheckCircle2, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const industry = await prisma.industry.findUnique({
    where: { slug: params.slug },
  });
  if (!industry) return { title: 'Industry Not Found' };
  return {
    title: `${industry.metaTitle} | Al Nawras Steel ME`,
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
  const services = await prisma.service.findMany({ take: 6 });
  const caseStudies = await prisma.caseStudy.findMany({ take: 3 });

  const faqs = [
    {
      question: `What structural steel standards does Al Nawras Steel adhere to for ${industry.title}?`,
      answer: `Al Nawras Steel ME operates strictly under ISO 9001, ISO 14001, and ISO 45001 management systems, adhering to international engineering specs including API PSL 1 standards where applicable.`,
    },
    {
      question: `Does Al Nawras Steel provide in-house blasting and painting for ${industry.title} structures?`,
      answer: `Yes, our 15,000 sqm plant in Hamriyah Free Zone, Sharjah features an in-house surface preparation and coating bay capable of SA 2.5 grit blasting and specialized marine/industrial epoxy painting.`,
    },
    {
      question: `How can companies request a quotation for ${industry.title} projects?`,
      answer: `You can submit your fabrication drawings and technical specifications directly via our dedicated Request a Quote form or by emailing admin@alnawrassteel.com.`,
    },
  ];

  const videoMap: Record<string, string> = {
    'oil-gas': '/videos/oil-gas.mp4',
    'marine': '/videos/marine.mp4',
    'civil-engineering': '/videos/engiering.mp4',
    'industrial': '/videos/steel.mp4',
    'construction': '/videos/steel.mp4',
    'energy': '/videos/oil-gas.mp4',
  };
  const heroVideo = videoMap[params.slug] || '/videos/steel.mp4';

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <JsonLd type="FAQPage" data={faqs} />
      <Header />

      <PageHero
        title={industry.title}
        subtitle="FABRICATION SOLUTIONS"
        eyebrow="ENGINEERING EXCELLENCE"
        description={industry.heroText}
        badgeText="SECTOR SPECIFIC"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        videoUrl={heroVideo}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="EXPLORE ALL SECTORS"
        secondaryCtaHref="/industries"
        stats={[
          { value: '15,000 m²', label: 'Sharjah Plant Area' },
          { value: '3 ISO', label: 'Certified QMS' },
          { value: '38+', label: 'Years Experience' },
        ]}
        breadcrumbs={[
          { label: 'Industries', href: '/industries' },
          { label: industry.title },
        ]}
      />

      {/* Main Content Body */}
      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-12">
              {/* Sector Challenges */}
              <div className="space-y-4">
                <div className="border-l-2 border-industrial-red pl-4">
                  <h2 className="text-2xl font-bold font-mono text-white uppercase">INDUSTRY CHALLENGES</h2>
                  <p className="text-xs text-industrial-muted">Key operational and engineering hurdles faced by clients in this sector.</p>
                </div>

                <div className="space-y-3">
                  {challenges.map((c: string, i: number) => (
                    <div key={i} className="p-4 bg-industrial-dark border border-industrial-border rounded-lg flex items-start gap-3 shadow-industrial-subtle">
                      <CheckCircle2 className="w-5 h-5 text-industrial-red-bright shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-gray-200 font-medium leading-relaxed">{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Capabilities */}
              <div className="space-y-4">
                <div className="border-l-2 border-industrial-red pl-4">
                  <h2 className="text-2xl font-bold font-mono text-white uppercase">AL NAWRAS FABRICATION SOLUTIONS</h2>
                  <p className="text-xs text-industrial-muted">Verified core capabilities deployed for {industry.title} projects.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {capabilities.map((cap: string, i: number) => (
                    <div key={i} className="p-5 bg-industrial-dark border border-industrial-border rounded-lg space-y-2">
                      <div className="text-xs font-mono font-bold text-industrial-red-bright">CAPABILITY 0{i + 1}</div>
                      <div className="text-sm font-bold font-mono text-white leading-snug">{cap}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Interlinked Services */}
              <div className="space-y-4">
                <div className="border-l-2 border-industrial-red pl-4">
                  <h2 className="text-2xl font-bold font-mono text-white uppercase">RELEVANT SERVICES</h2>
                  <p className="text-xs text-industrial-muted">Certified fabrication processes executed in our 15,000 sqm plant.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((srv) => (
                    <Link
                      key={srv.id}
                      href={`/services/${srv.slug}`}
                      className="p-4 bg-industrial-dark border border-industrial-border hover:border-industrial-red/50 rounded transition block group"
                    >
                      <h4 className="text-xs font-bold font-mono text-white group-hover:text-industrial-red-bright transition uppercase mb-1 flex items-center justify-between">
                        <span>{srv.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                      </h4>
                      <p className="text-[11px] text-industrial-muted line-clamp-2">{srv.description}</p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ISO Quality Assurance Card */}
              <div className="p-6 bg-industrial-dark border border-industrial-border rounded-lg border-l-4 border-industrial-red space-y-2">
                <h4 className="text-sm font-bold font-mono text-white uppercase flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-industrial-red-bright" />
                  <span>ISO 9001 • ISO 14001 • ISO 45001 CERTIFIED QUALITY</span>
                </h4>
                <p className="text-xs text-industrial-muted leading-relaxed font-sans">
                  All steelwork for {industry.title} operations undergoes strict QMS inspection routines, material traceabilities, welder qualification records, and surface coating DFT measurements inside our Sharjah facility.
                </p>
              </div>

              {/* Sector FAQs */}
              <div className="space-y-4">
                <div className="border-l-2 border-industrial-red pl-4">
                  <h2 className="text-2xl font-bold font-mono text-white uppercase">{industry.title} FREQUENTLY ASKED QUESTIONS</h2>
                </div>

                <div className="space-y-3 font-mono">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="p-5 bg-industrial-dark border border-industrial-border rounded-lg space-y-1">
                      <h3 className="text-xs font-bold text-white">{faq.question}</h3>
                      <p className="text-xs text-industrial-muted leading-relaxed font-sans">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <QuoteForm
                  sourcePage={`industry_${industry.slug}`}
                  defaultIndustry={industry.title}
                  title={`DISCUSS YOUR ${industry.title.toUpperCase()} PROJECT`}
                  subtitle="Submit your engineering specifications directly to our Sharjah technical department."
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

