import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import JsonLd from '@/components/seo/JsonLd';
import { prisma } from '@/lib/db';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/Motion';
import { CheckCircle2, ArrowRight, ShieldCheck, Award, Factory, ArrowLeft } from 'lucide-react';

const industryImages: Record<string, string> = {
  'oil-gas': 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=80',
  'marine': 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80',
  'civil-engineering': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80',
  'construction': 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80',
  'industrial': 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1400&q=80',
  'energy': 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80',
};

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

  const heroBg = industryImages[industry.slug] || industryImages['oil-gas'];

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <JsonLd type="FAQPage" data={faqs} />
      <Header />

      {/* Hero */}
      <section className="relative bg-steel-950 text-white py-20 border-b-2 border-brand-orange overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img src={heroBg} alt={industry.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-steel-950 via-steel-950/90 to-steel-950/60" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 space-y-4">
          <FadeIn direction="up">
            <Link href="/industries" className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-brand-orange hover:underline mb-2">
              <ArrowLeft className="w-3.5 h-3.5" /> BACK TO ALL INDUSTRIES
            </Link>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <div className="inline-flex items-center gap-2 bg-steel-900/90 border border-steel-800 px-3.5 py-1.5 rounded text-xs font-mono font-bold text-brand-orange">
              <Award className="w-4 h-4 text-brand-orange" />
              <span>DEDICATED SECTOR LANDING PAGE</span>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-mono uppercase tracking-tight leading-tight">
              {industry.title} <span className="text-brand-orange">SOLUTIONS</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
              {industry.heroText}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-12">
            {/* Sector Challenges */}
            <FadeIn direction="up" className="space-y-4">
              <div className="border-l-4 border-brand-orange pl-4">
                <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">INDUSTRY CHALLENGES</h2>
                <p className="text-xs text-steel-600">Key operational and engineering hurdles faced by clients in this sector.</p>
              </div>

              <div className="space-y-3">
                {challenges.map((c: string, i: number) => (
                  <div key={i} className="p-4 bg-steel-50 border border-steel-200 rounded-lg flex items-start gap-3 shadow-sm hover:border-brand-orange transition">
                    <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-steel-800 font-medium leading-relaxed">{c}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Relevant Capabilities */}
            <FadeIn direction="up" className="space-y-4">
              <div className="border-l-4 border-brand-orange pl-4">
                <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">AL NAWRAS FABRICATION SOLUTIONS</h2>
                <p className="text-xs text-steel-600">Verified core capabilities deployed for {industry.title} projects.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {capabilities.map((cap: string, i: number) => (
                  <div key={i} className="p-5 bg-steel-950 text-white rounded-lg border-l-4 border-brand-orange shadow-md space-y-2">
                    <div className="text-xs font-mono font-bold text-brand-orange">CAPABILITY 0{i + 1}</div>
                    <div className="text-sm font-bold font-mono leading-snug">{cap}</div>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Related Services */}
            <FadeIn direction="up" className="space-y-4">
              <div className="border-l-4 border-brand-orange pl-4">
                <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">RELEVANT SERVICES</h2>
                <p className="text-xs text-steel-600">Certified fabrication processes executed in our 15,000 sqm plant.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((srv) => (
                  <Link key={srv.id} href={`/services/${srv.slug}`} className="p-4 bg-steel-50 border border-steel-200 rounded hover:border-brand-orange transition block">
                    <h4 className="text-xs font-bold font-mono text-steel-950 uppercase mb-1">{srv.title}</h4>
                    <p className="text-[11px] text-steel-600 line-clamp-2">{srv.description}</p>
                  </Link>
                ))}
              </div>
            </FadeIn>

            {/* QMS Quality Badge */}
            <FadeIn direction="up" className="p-6 bg-steel-950 text-white rounded-lg border-l-4 border-brand-orange space-y-2">
              <h4 className="text-sm font-bold font-mono uppercase flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-orange" />
                <span>ISO 9001 • ISO 14001 • ISO 45001 CERTIFIED QUALITY</span>
              </h4>
              <p className="text-xs text-steel-300 leading-relaxed">
                All steelwork for {industry.title} operations undergoes strict QMS inspection routines, material traceabilities, welder qualification records, and surface coating DFT measurements.
              </p>
            </FadeIn>

            {/* Sector FAQs */}
            <FadeIn direction="up" className="space-y-4">
              <div className="border-l-4 border-brand-orange pl-4">
                <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">{industry.title} FREQUENTLY ASKED QUESTIONS</h2>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="p-5 bg-steel-50 border border-steel-200 rounded-lg space-y-1">
                    <h3 className="text-xs font-bold font-mono text-steel-950">{faq.question}</h3>
                    <p className="text-xs text-steel-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Dedicated Lead Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <LeadForm
                sourcePage={`industry_${industry.slug}`}
                defaultIndustry={industry.title}
                title={`Discuss Your ${industry.title} Project`}
                subtitle="Submit your project requirements directly to our Sharjah engineering team."
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
