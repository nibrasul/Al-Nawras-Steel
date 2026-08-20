import React from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { prisma } from '@/lib/db';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Steel Fabrication Services | Al Nawras Steel ME Sharjah',
  description: 'Explore 12 verified steel fabrication services including fabrication drawings, substructure masts, mud tank systems, piping solutions, and CNC plasma cutting.',
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany();

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
            ENGINEERING & FABRICATION CAPABILITIES
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            VERIFIED FABRICATION SERVICES
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            12 comprehensive steel fabrication solutions executed inside our 15,000 sqm plant in Sharjah, UAE, backed by ISO 9001, ISO 14001, and ISO 45001 management systems.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv) => (
            <div key={srv.id} className="bg-steel-50 border border-steel-200 rounded p-6 flex flex-col justify-between hover:border-brand-orange shadow-sm transition">
              <div className="space-y-3">
                <div className="text-xs font-mono font-bold text-brand-orange uppercase">
                  SOLUTIONS / {srv.slug.substring(0, 4).toUpperCase()}
                </div>
                <h2 className="text-xl font-bold font-mono text-steel-950">{srv.title}</h2>
                <p className="text-xs text-steel-600 leading-relaxed">{srv.description}</p>
                {srv.materials && (
                  <div className="pt-2 text-[11px] text-steel-500 font-semibold">
                    <span className="text-steel-900 font-bold">Materials:</span> {srv.materials}
                  </div>
                )}
              </div>

              <div className="pt-6">
                <Link
                  href={`/services/${srv.slug}`}
                  className="w-full bg-steel-900 hover:bg-brand-orange text-white text-xs font-bold uppercase py-3 px-4 rounded text-center block transition"
                >
                  VIEW SERVICE DETAILS
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lead Form CTA */}
      <section className="py-16 bg-steel-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <LeadForm sourcePage="services_overview" title="Discuss Your Service Requirements" />
        </div>
      </section>

      <Footer />
    </div>
  );
}
