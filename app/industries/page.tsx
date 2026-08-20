import React from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { prisma } from '@/lib/db';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Industries Served | Al Nawras Steel ME Sharjah UAE',
  description: 'Specialized steel fabrication solutions for Oil & Gas, Marine, Civil Engineering, Industrial Manufacturing, Construction, and Energy sectors.',
};

export default async function IndustriesPage() {
  const industries = await prisma.industry.findMany();

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
            SECTOR ARCHITECTURE
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            INDUSTRIES WE SERVE
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            Tailored engineering capabilities and ISO-certified steel fabrication for critical industrial sectors across the Middle East and Europe.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((ind) => (
            <div key={ind.id} className="bg-steel-50 border border-steel-200 rounded p-6 flex flex-col justify-between hover:border-brand-orange shadow-sm transition">
              <div className="space-y-3">
                <div className="text-xs font-mono font-bold text-brand-orange uppercase">
                  SECTOR / {ind.slug.toUpperCase()}
                </div>
                <h2 className="text-xl font-bold font-mono text-steel-950">{ind.title}</h2>
                <p className="text-xs text-steel-600 leading-relaxed">{ind.heroText}</p>
              </div>

              <div className="pt-6">
                <Link
                  href={`/industries/${ind.slug}`}
                  className="w-full bg-steel-900 hover:bg-brand-orange text-white text-xs font-bold uppercase py-3 px-4 rounded text-center block transition"
                >
                  EXPLORE SECTOR SOLUTIONS
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
