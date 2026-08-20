import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import JsonLd from '@/components/seo/JsonLd';
import { prisma } from '@/lib/db';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
  });
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.title} | Al Nawras Steel ME Services`,
    description: service.description,
  };
}

export default async function SingleServicePage({ params }: { params: { slug: string } }) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
  });

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <JsonLd type="Service" data={service} />
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
            AL NAWRAS FABRICATION SOLUTION
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            {service.title}
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            {service.description}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">OVERVIEW & CAPABILITIES</h2>
              <p className="text-xs sm:text-sm text-steel-700 leading-relaxed">
                Executed within our 15,000 sqm plant in Hamriyah Free Zone, Sharjah, UAE. Built in compliance with ISO 9001 quality management procedures and backed by experienced fabricators, certified welders, and NDT inspection routines.
              </p>
            </div>

            {service.process && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold font-mono text-steel-950 uppercase">FABRICATION WORKFLOW & PROCESS</h3>
                <div className="bg-steel-50 border border-steel-200 rounded p-6">
                  <div className="text-xs text-steel-800 font-mono font-bold leading-relaxed">
                    {service.process}
                  </div>
                </div>
              </div>
            )}

            {service.materials && (
              <div className="space-y-3">
                <h3 className="text-xl font-bold font-mono text-steel-950 uppercase">MATERIALS & SPECIFICATIONS</h3>
                <div className="p-4 bg-steel-50 border border-steel-200 rounded text-xs text-steel-800 font-medium">
                  {service.materials}
                </div>
              </div>
            )}

            <div className="p-6 bg-steel-950 text-white rounded border-l-4 border-brand-orange space-y-2">
              <h4 className="text-sm font-bold font-mono text-white uppercase">ISO 9001 / ISO 14001 / ISO 45001 COMPLIANCE</h4>
              <p className="text-xs text-steel-300">
                All fabrication work adheres strictly to QMS procedures established since 2021, guaranteeing reliable structural performance and safety compliance.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LeadForm
              sourcePage={`service_${service.slug}`}
              defaultService={service.title}
              title={`Inquire About ${service.title}`}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
