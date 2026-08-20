import React from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { prisma } from '@/lib/db';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/Motion';
import { ArrowRight, Flame, Anchor, Building2, HardHat, Factory, Zap, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Industries Served | Oil & Gas, Marine, Civil Engineering | Al Nawras Steel ME',
  description: 'Specialized steel fabrication solutions for Oil & Gas, Marine, Civil Engineering, Industrial Manufacturing, Construction, and Energy sectors.',
};

const iconMap: Record<string, any> = {
  'oil-gas': Flame,
  'marine': Anchor,
  'civil-engineering': Building2,
  'construction': HardHat,
  'industrial': Factory,
  'energy': Zap,
};

const imageMap: Record<string, string> = {
  'oil-gas': 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
  'marine': 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
  'civil-engineering': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
  'construction': 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
  'industrial': 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
  'energy': 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80',
};

export default async function IndustriesPage() {
  const industries = await prisma.industry.findMany();

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="relative bg-steel-950 text-white py-20 border-b-2 border-brand-orange overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 space-y-4">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 bg-steel-900 border border-steel-800 px-3.5 py-1.5 rounded text-xs font-mono font-bold text-brand-orange">
              <ShieldCheck className="w-4 h-4" />
              <span>ENTERPRISE INDUSTRY ARCHITECTURE</span>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-mono uppercase tracking-tight leading-tight">
              SPECIALIZED SECTOR <span className="text-brand-orange">SOLUTIONS</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
              Tailored engineering capabilities, PSL 1 compliance, and ISO-certified steel fabrication for heavy industrial sectors operating in the Middle East and Europe.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Interactive Grid */}
      <section className="py-20 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-black font-mono text-steel-950 uppercase">
              SELECT AN INDUSTRY TO EXPLORE CAPABILITIES
            </h2>
            <p className="text-xs text-steel-600">
              Each sector features custom engineering challenges, verified services, relevant project case studies, and dedicated RFQ forms.
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind) => {
              const IconComponent = iconMap[ind.slug] || Factory;
              const bgImg = imageMap[ind.slug] || imageMap['oil-gas'];

              return (
                <StaggerItem key={ind.id}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="group bg-steel-50 border border-steel-200 rounded-lg overflow-hidden flex flex-col justify-between hover:border-brand-orange shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block h-full"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-steel-950">
                      <img
                        src={bgImg}
                        alt={ind.title}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-steel-950 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-brand-orange uppercase bg-steel-950/80 px-2.5 py-1 rounded border border-steel-800">
                          {ind.title}
                        </span>
                        <div className="w-9 h-9 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-md">
                          <IconComponent className="w-5 h-5" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold font-mono text-steel-950 group-hover:text-brand-orange transition-colors">
                          {ind.title}
                        </h3>
                        <p className="text-xs text-steel-600 leading-relaxed line-clamp-3">
                          {ind.heroText}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-steel-200 flex items-center justify-between text-xs font-bold text-brand-orange">
                        <span>EXPLORE SECTOR LANDING PAGE</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Lead Form CTA */}
      <section className="py-20 bg-steel-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <FadeIn direction="up">
            <LeadForm sourcePage="industries_overview" title="Discuss Your Sector Specific Project" />
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
}
