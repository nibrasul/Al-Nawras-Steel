import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import JsonLd from '@/components/seo/JsonLd';
import { prisma } from '@/lib/db';
import { ShieldCheck, Award, Factory, Users, ChevronRight, CheckCircle2, ArrowRight, Building2, Anchor, HardHat, Flame } from 'lucide-react';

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

      {/* Hero Section */}
      <section className="relative bg-steel-950 text-white overflow-hidden py-20 lg:py-28 border-b-2 border-brand-orange">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(#475569_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-steel-900/90 border border-steel-800 px-3.5 py-1.5 rounded text-xs font-mono font-bold text-brand-orange">
              <Award className="w-4 h-4 text-brand-orange" />
              <span>EST. 1986 • 30+ YEARS OF ENGINEERING EXCELLENCE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight font-mono leading-[1.1]">
              ENGINEERED STEEL SOLUTIONS <span className="text-brand-orange">FOR DEMANDING PROJECTS</span>
            </h1>

            <p className="text-sm sm:text-base text-steel-300 max-w-2xl leading-relaxed">
              Sharjah-based ISO 9001, ISO 14001, and ISO 45001 certified industrial steel fabricator operating across a 15,000 sqm facility. Delivering heavy structures, mud tank systems, PSL 1 masts, and piping solutions for Oil & Gas, Marine, and Civil Engineering sectors.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/request-a-quote"
                className="bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold uppercase tracking-wider px-6 py-4 rounded shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2"
              >
                <span>REQUEST A QUOTE</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="bg-steel-900 border border-steel-700 hover:bg-steel-800 text-white text-xs font-bold uppercase tracking-wider px-6 py-4 rounded transition-all inline-flex items-center gap-2"
              >
                <span>EXPLORE CAPABILITIES</span>
                <ChevronRight className="w-4 h-4 text-steel-400" />
              </Link>
            </div>
          </div>

          {/* Hero Form / CTA Card */}
          <div className="lg:col-span-5">
            <LeadForm sourcePage="homepage_hero" />
          </div>
        </div>
      </section>

      {/* Trust & Credibility Stats Counter */}
      <section className="bg-white border-b border-steel-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="border-l-4 border-brand-orange pl-4 space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-steel-950 font-mono">30+ YEARS</div>
            <div className="text-xs font-bold text-steel-600 uppercase tracking-wider">Industry Experience (Est. 1986)</div>
          </div>

          <div className="border-l-4 border-brand-orange pl-4 space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-steel-950 font-mono">15,000 SQM</div>
            <div className="text-xs font-bold text-steel-600 uppercase tracking-wider">Sharjah Plant & Blasting Bay</div>
          </div>

          <div className="border-l-4 border-brand-orange pl-4 space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-steel-950 font-mono">150+ PROS</div>
            <div className="text-xs font-bold text-steel-600 uppercase tracking-wider">Certified Welders & Engineers</div>
          </div>

          <div className="border-l-4 border-brand-orange pl-4 space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-steel-950 font-mono">3 ISO CODES</div>
            <div className="text-xs font-bold text-steel-600 uppercase tracking-wider">ISO 9001 • 14001 • 45001</div>
          </div>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/industries/oil-gas" className="group bg-white p-6 rounded border border-steel-200 hover:border-brand-orange shadow-sm hover:shadow-md transition">
              <Flame className="w-8 h-8 text-brand-orange mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-base font-bold text-steel-950 uppercase font-mono mb-2">OIL & GAS</h3>
              <p className="text-xs text-steel-600 leading-relaxed mb-4">
                Manufacturing of PSL 1 substructure masts, mud tank systems, skids, and high-pressure piping.
              </p>
              <span className="text-xs font-bold text-brand-orange inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Explore Sector <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link href="/industries/marine" className="group bg-white p-6 rounded border border-steel-200 hover:border-brand-orange shadow-sm hover:shadow-md transition">
              <Anchor className="w-8 h-8 text-brand-orange mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-base font-bold text-steel-950 uppercase font-mono mb-2">MARINE & OFFSHORE</h3>
              <p className="text-xs text-steel-600 leading-relaxed mb-4">
                Heavy structural steelwork, vessel frames, and specialized SA 2.5 blasting and marine painting.
              </p>
              <span className="text-xs font-bold text-brand-orange inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Explore Sector <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link href="/industries/civil-engineering" className="group bg-white p-6 rounded border border-steel-200 hover:border-brand-orange shadow-sm hover:shadow-md transition">
              <Building2 className="w-8 h-8 text-brand-orange mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-base font-bold text-steel-950 uppercase font-mono mb-2">CIVIL ENGINEERING</h3>
              <p className="text-xs text-steel-600 leading-relaxed mb-4">
                Fabrication drawings, structural steel erection, CNC plasma cutting, and onsite installation.
              </p>
              <span className="text-xs font-bold text-brand-orange inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Explore Sector <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv) => (
              <div key={srv.id} className="p-6 bg-steel-50 border border-steel-200 rounded hover:bg-white hover:border-brand-orange shadow-sm transition">
                <div className="w-8 h-8 bg-steel-950 text-brand-orange rounded flex items-center justify-center font-mono font-bold text-xs mb-4">
                  {srv.slug.substring(0, 2).toUpperCase()}
                </div>
                <h3 className="text-base font-bold text-steel-950 font-mono mb-2">{srv.title}</h3>
                <p className="text-xs text-steel-600 leading-relaxed mb-4 line-clamp-3">{srv.description}</p>
                <Link href={`/services/${srv.slug}`} className="text-xs font-bold text-brand-orange hover:underline inline-flex items-center gap-1">
                  View Specifications <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((cs) => (
              <div key={cs.id} className="bg-white border border-steel-200 rounded overflow-hidden shadow-sm hover:shadow-md transition">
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
            ))}
          </div>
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
