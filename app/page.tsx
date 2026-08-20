import React from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import JsonLd from '@/components/seo/JsonLd';
import { prisma } from '@/lib/db';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/Motion';
import { ShieldCheck, Award, Factory, ChevronRight, CheckCircle2, ArrowRight, Building2, Anchor, HardHat, Flame, Globe2, Layers, Cpu } from 'lucide-react';

export const metadata = {
  title: 'Al Nawras Steel ME | Enterprise Steel Fabrication | Sharjah UAE',
  description: 'ISO 9001, ISO 14001, ISO 45001 certified steel fabrication company in Sharjah, UAE. Operating since 1986 with 15,000 sqm plant serving Oil & Gas, Marine, and Civil Engineering.',
};

export default async function HomePage() {
  const services = await prisma.service.findMany({ take: 12 });
  const caseStudies = await prisma.caseStudy.findMany({ take: 4 });

  const faqs = [
    {
      question: 'What steel fabrication services does Al Nawras Steel ME provide?',
      answer: 'Al Nawras Steel ME provides 12 core verified solutions including Preparation of Fabrication Drawings, Substructure Mast Manufacturing (PSL 1), Steel Structure Fabrication & Erection, Mud Tank Systems, Piping Solutions, General Fabrication, CNC Plasma Cutting, Steel Material Supply, In-House Blasting & Painting, Onsite Installation & Repair, Technical Manpower Support, and Labour Supply.',
    },
    {
      question: 'Where is Al Nawras Steel ME located and what is its facility scale?',
      answer: 'Al Nawras Steel ME is located in Hamriyah Free Zone, Plot 1L-28,29, Sharjah, UAE. The facility spans 15,000 sqm complete with in-house blasting and painting facilities and full machinery lines.',
    },
    {
      question: 'What ISO certifications does Al Nawras Steel ME hold?',
      answer: 'Al Nawras Steel ME holds ISO 9001 (Quality Management System), ISO 14001 (Environmental Management), and ISO 45001 (Occupational Health & Safety) certifications.',
    },
  ];

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <JsonLd type="Organization" data={{}} />
      <JsonLd type="FAQPage" data={faqs} />
      <Header />

      {/* Hero Section with Live Background Industrial Video Loop */}
      <section className="relative min-h-[85vh] flex items-center bg-steel-950 text-white overflow-hidden border-b-4 border-brand-orange">
        {/* Background Video Player */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1920&q=80"
          className="absolute inset-0 w-full h-full object-cover scale-105 filter brightness-75 transition-all duration-1000"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-welder-working-with-sparks-42861-large.mp4"
            type="video/mp4"
          />
          <source
            src="https://cdn.coverr.co/videos/coverr-welding-metal-in-a-workshop-4560/1080p.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dark Cinematic Gradient Overlays for High Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-steel-950/95 via-steel-950/80 to-steel-950/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-steel-950 via-transparent to-steel-950/40 z-10" />

        {/* Floating Side ISO Badges */}
        <div className="hidden lg:flex flex-col gap-3 absolute left-6 top-1/2 -translate-y-1/2 z-20">
          <div className="group bg-steel-900/80 backdrop-blur-md border border-steel-700/80 hover:border-brand-orange p-2.5 rounded-lg flex items-center gap-2 text-white shadow-xl transition-all hover:scale-105">
            <ShieldCheck className="w-5 h-5 text-brand-orange shrink-0" />
            <div className="text-[10px] font-mono font-bold uppercase leading-tight">
              <div>ISO 9001</div>
              <div className="text-steel-400 text-[8px]">QUALITY</div>
            </div>
          </div>
          <div className="group bg-steel-900/80 backdrop-blur-md border border-steel-700/80 hover:border-brand-orange p-2.5 rounded-lg flex items-center gap-2 text-white shadow-xl transition-all hover:scale-105">
            <ShieldCheck className="w-5 h-5 text-brand-orange shrink-0" />
            <div className="text-[10px] font-mono font-bold uppercase leading-tight">
              <div>ISO 14001</div>
              <div className="text-steel-400 text-[8px]">ENVIRONMENT</div>
            </div>
          </div>
          <div className="group bg-steel-900/80 backdrop-blur-md border border-steel-700/80 hover:border-brand-orange p-2.5 rounded-lg flex items-center gap-2 text-white shadow-xl transition-all hover:scale-105">
            <ShieldCheck className="w-5 h-5 text-brand-orange shrink-0" />
            <div className="text-[10px] font-mono font-bold uppercase leading-tight">
              <div>ISO 45001</div>
              <div className="text-steel-400 text-[8px]">SAFETY</div>
            </div>
          </div>
        </div>

        {/* Main Hero Content (Clean & Expanded) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 lg:py-28 relative z-20 w-full">
          <div className="max-w-3xl space-y-6 lg:pl-8">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 bg-brand-orange/90 text-white px-3.5 py-1.5 rounded text-xs font-mono font-bold uppercase tracking-wider shadow-lg">
                <Award className="w-4 h-4 text-white" />
                <span>30+ YEARS OF ENGINEERING EXCELLENCE IN</span>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.1}>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight font-mono leading-[1.08]">
                STEEL FABRICATION <span className="text-brand-orange">& SERVICES</span>
              </h1>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <p className="text-base sm:text-lg text-steel-200 leading-relaxed font-sans max-w-2xl">
                Specializing in oil and gas, marine, and civil engineering sectors, we have been serving clients in the Middle East and internationally since 1986 from our 15,000 sqm Sharjah facility.
              </p>
            </FadeIn>

            {/* Micro Stats Row */}
            <FadeIn direction="up" delay={0.3} className="pt-4 grid grid-cols-3 gap-6 border-t border-steel-800/80 max-w-xl">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white font-mono">15,000</div>
                <div className="text-[10px] sm:text-xs text-brand-orange font-bold uppercase tracking-wider mt-0.5">SQM Plant Area</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white font-mono">150+</div>
                <div className="text-[10px] sm:text-xs text-brand-orange font-bold uppercase tracking-wider mt-0.5">Skilled Workforce</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white font-mono">ISO 3x</div>
                <div className="text-[10px] sm:text-xs text-brand-orange font-bold uppercase tracking-wider mt-0.5">QMS Certified</div>
              </div>
            </FadeIn>

            {/* Action Buttons */}
            <FadeIn direction="up" delay={0.4} className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/request-a-quote"
                className="bg-brand-orange hover:bg-brand-orange-hover text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-8 py-4 rounded shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 transform hover:-translate-y-0.5"
              >
                <span>REQUEST A QUOTE</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="bg-steel-900/90 border border-steel-700 hover:bg-steel-800 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-8 py-4 rounded transition-all inline-flex items-center gap-2 backdrop-blur-sm"
              >
                <span>EXPLORE CAPABILITIES</span>
                <ChevronRight className="w-4 h-4 text-steel-400" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Trust & Credibility Stats Counter */}
      <section className="bg-white border-b border-steel-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <FadeIn direction="up" delay={0.1} className="border-l-4 border-brand-orange pl-4 space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-steel-950 font-mono">30+ YEARS</div>
            <div className="text-xs font-bold text-steel-600 uppercase tracking-wider">Industry Experience (Est. 1986)</div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2} className="border-l-4 border-brand-orange pl-4 space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-steel-950 font-mono">15,000 SQM</div>
            <div className="text-xs font-bold text-steel-600 uppercase tracking-wider">Sharjah Plant & Blasting Bay</div>
          </FadeIn>

          <FadeIn direction="up" delay={0.3} className="border-l-4 border-brand-orange pl-4 space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-steel-950 font-mono">150+ PROS</div>
            <div className="text-xs font-bold text-steel-600 uppercase tracking-wider">Certified Welders & Engineers</div>
          </FadeIn>

          <FadeIn direction="up" delay={0.4} className="border-l-4 border-brand-orange pl-4 space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-steel-950 font-mono">3 ISO CODES</div>
            <div className="text-xs font-bold text-steel-600 uppercase tracking-wider">ISO 9001 • 14001 • 45001</div>
          </FadeIn>
        </div>
      </section>

      {/* TRUSTED BY LEADING COMPANIES SECTION */}
      <section className="py-16 bg-steel-950 text-white border-b border-steel-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <FadeIn direction="up" className="text-center space-y-2">
            <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
              CLIENT CREDIBILITY & GLOBAL RELIABILITY
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-mono uppercase tracking-tight text-white">
              TRUSTED BY LEADING COMPANIES
            </h2>
            <p className="text-xs text-steel-400 max-w-2xl mx-auto">
              Partnering with top regional and international EPC contractors, oilfield operators, marine logistics firms, and civil engineering leaders across the Middle East and Europe since 1986.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <StaggerItem>
              <div className="bg-steel-900/80 border border-steel-800 p-6 rounded-lg text-center space-y-2 hover:border-brand-orange transition-all duration-300 group">
                <Flame className="w-7 h-7 text-brand-orange mx-auto group-hover:scale-110 transition-transform" />
                <div className="text-xs font-mono font-bold text-white tracking-wider">OIL & GAS</div>
                <div className="text-[10px] text-steel-400 uppercase font-mono">DRILLING RIGS</div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-steel-900/80 border border-steel-800 p-6 rounded-lg text-center space-y-2 hover:border-brand-orange transition-all duration-300 group">
                <Anchor className="w-7 h-7 text-brand-orange mx-auto group-hover:scale-110 transition-transform" />
                <div className="text-xs font-mono font-bold text-white tracking-wider">OFFSHORE</div>
                <div className="text-[10px] text-steel-400 uppercase font-mono">MARINE FLEET</div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-steel-900/80 border border-steel-800 p-6 rounded-lg text-center space-y-2 hover:border-brand-orange transition-all duration-300 group">
                <Building2 className="w-7 h-7 text-brand-orange mx-auto group-hover:scale-110 transition-transform" />
                <div className="text-xs font-mono font-bold text-white tracking-wider">EPC PLANTS</div>
                <div className="text-[10px] text-steel-400 uppercase font-mono">CHEMICAL & CEMENT</div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-steel-900/80 border border-steel-800 p-6 rounded-lg text-center space-y-2 hover:border-brand-orange transition-all duration-300 group">
                <Globe2 className="w-7 h-7 text-brand-orange mx-auto group-hover:scale-110 transition-transform" />
                <div className="text-xs font-mono font-bold text-white tracking-wider">EUROPEAN</div>
                <div className="text-[10px] text-steel-400 uppercase font-mono">EXPORT MARKETS</div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-steel-900/80 border border-steel-800 p-6 rounded-lg text-center space-y-2 hover:border-brand-orange transition-all duration-300 group">
                <Layers className="w-7 h-7 text-brand-orange mx-auto group-hover:scale-110 transition-transform" />
                <div className="text-xs font-mono font-bold text-white tracking-wider">POWER INFRA</div>
                <div className="text-[10px] text-steel-400 uppercase font-mono">UTILITY GRIDS</div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-steel-900/80 border border-steel-800 p-6 rounded-lg text-center space-y-2 hover:border-brand-orange transition-all duration-300 group">
                <Cpu className="w-7 h-7 text-brand-orange mx-auto group-hover:scale-110 transition-transform" />
                <div className="text-xs font-mono font-bold text-white tracking-wider">HEAVY INDUSTRY</div>
                <div className="text-[10px] text-steel-400 uppercase font-mono">PLANT ERECTION</div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Industry Focus Sectors */}
      <section className="py-20 bg-steel-100 border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest mb-1">
                SECTOR ARCHITECTURE
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-steel-950 uppercase font-mono tracking-tight">
                INDUSTRIES WE SERVE
              </h2>
            </div>
            <Link href="/industries" className="text-xs font-bold text-brand-orange hover:underline inline-flex items-center gap-1">
              VIEW ALL INDUSTRIES <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <StaggerItem>
              <Link href="/industries/oil-gas" className="group bg-white p-6 rounded-lg border border-steel-200 hover:border-brand-orange shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block h-full">
                <Flame className="w-8 h-8 text-brand-orange mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-base font-bold text-steel-950 uppercase font-mono mb-2">OIL & GAS</h3>
                <p className="text-xs text-steel-600 leading-relaxed mb-4">
                  Manufacturing of PSL 1 substructure masts, mud tank systems, skids, and high-pressure piping.
                </p>
                <span className="text-xs font-bold text-brand-orange inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore Sector <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link href="/industries/marine" className="group bg-white p-6 rounded-lg border border-steel-200 hover:border-brand-orange shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block h-full">
                <Anchor className="w-8 h-8 text-brand-orange mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-base font-bold text-steel-950 uppercase font-mono mb-2">MARINE & OFFSHORE</h3>
                <p className="text-xs text-steel-600 leading-relaxed mb-4">
                  Heavy structural steelwork, vessel frames, and specialized SA 2.5 blasting and marine painting.
                </p>
                <span className="text-xs font-bold text-brand-orange inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore Sector <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link href="/industries/civil-engineering" className="group bg-white p-6 rounded-lg border border-steel-200 hover:border-brand-orange shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block h-full">
                <Building2 className="w-8 h-8 text-brand-orange mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-base font-bold text-steel-950 uppercase font-mono mb-2">CIVIL ENGINEERING</h3>
                <p className="text-xs text-steel-600 leading-relaxed mb-4">
                  Fabrication drawings, structural steel erection, CNC plasma cutting, and onsite installation.
                </p>
                <span className="text-xs font-bold text-brand-orange inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore Sector <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 12 Verified Services Grid */}
      <section className="py-20 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
              FABRICATION CAPABILITIES
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-steel-950 uppercase font-mono tracking-tight">
              12 VERIFIED FABRICATION SOLUTIONS
            </h2>
            <p className="text-xs text-steel-600 leading-relaxed">
              Executed in our 15,000 sqm Hamriyah Free Zone facility using certified welders, precision CNC cutting, and QMS quality control.
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv) => (
              <StaggerItem key={srv.id}>
                <div className="p-6 bg-steel-50 border border-steel-200 rounded hover:bg-white hover:border-brand-orange shadow-sm hover:shadow-md transition h-full flex flex-col justify-between">
                  <div>
                    <div className="w-8 h-8 bg-steel-950 text-brand-orange rounded flex items-center justify-center font-mono font-bold text-xs mb-4">
                      {srv.slug.substring(0, 2).toUpperCase()}
                    </div>
                    <h3 className="text-base font-bold text-steel-950 font-mono mb-2">{srv.title}</h3>
                    <p className="text-xs text-steel-600 leading-relaxed mb-4 line-clamp-3">{srv.description}</p>
                  </div>
                  <Link href={`/services/${srv.slug}`} className="text-xs font-bold text-brand-orange hover:underline inline-flex items-center gap-1 pt-2">
                    View Specifications <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Primary Quote Lead Capture Section */}
      <section className="py-20 bg-steel-900 border-b border-steel-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <FadeIn direction="up">
            <LeadForm sourcePage="homepage_quote_section" title="Submit Your Project Inquiry" />
          </FadeIn>
        </div>
      </section>

      {/* CEO Shalvin Mendez Statement */}
      <section className="bg-steel-950 text-white py-16 border-b border-steel-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <Award className="w-12 h-12 text-brand-orange mx-auto" />
          <blockquote className="text-lg sm:text-2xl font-serif italic text-steel-200 leading-relaxed">
            "We have built steadily, with quality being our main driving force, and are very proud of our reputation as one of the most reliable Fabrication Contractors in the UAE."
          </blockquote>
          <div>
            <div className="text-base font-bold font-mono text-white">Shalvin Mendez</div>
            <div className="text-xs text-brand-orange font-bold uppercase tracking-wider">CEO, Al Nawras Steel Middle East</div>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-20 bg-steel-50 border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest mb-1">
                PROJECT TRACK RECORD
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-steel-950 uppercase font-mono tracking-tight">
                FEATURED CASE STUDIES
              </h2>
            </div>
            <Link href="/case-studies" className="text-xs font-bold text-brand-orange hover:underline inline-flex items-center gap-1">
              EXPLORE ALL PROJECTS <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((cs) => (
              <StaggerItem key={cs.id}>
                <div className="bg-white border border-steel-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:border-brand-orange transition">
                  <div className="p-6 space-y-3">
                    <span className="inline-block bg-steel-100 text-steel-800 text-[10px] font-mono font-bold px-2.5 py-1 rounded uppercase">
                      {cs.category}
                    </span>
                    <h3 className="text-xl font-bold text-steel-950 font-mono">{cs.title}</h3>
                    <p className="text-xs text-steel-600 leading-relaxed">{cs.description}</p>
                    <div className="pt-2">
                      <Link href={`/case-studies/${cs.slug}`} className="text-xs font-bold text-brand-orange hover:underline inline-flex items-center gap-1">
                        Read Full Case Study <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Commercial Q&A / AEO Section */}
      <section className="py-20 bg-white border-b border-steel-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-steel-950 uppercase font-mono tracking-tight">
              COMMERCIAL & TECHNICAL INQUIRIES
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6 bg-steel-50 border border-steel-200 rounded space-y-2">
                <h3 className="text-sm font-bold text-steel-950 font-mono flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs text-steel-600 leading-relaxed pl-6">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
