import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { prisma } from '@/lib/db';
import { ArrowLeft, Download, ShieldCheck } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const prod = await prisma.product.findUnique({
    where: { slug: params.slug },
  });
  if (!prod) return { title: 'Product Not Found' };
  return {
    title: `${prod.title} | B2B Catalogue | Al Nawras Steel ME`,
    description: prod.description,
  };
}

export default async function SingleProductPage({ params }: { params: { slug: string } }) {
  const prod = await prisma.product.findUnique({
    where: { slug: params.slug },
  });

  if (!prod) {
    notFound();
  }

  const specs = prod.specifications ? JSON.parse(prod.specifications) : {};

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <Link href="/products" className="inline-flex items-center gap-1 text-xs font-mono font-bold text-brand-orange hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" /> BACK TO PRODUCT CATALOGUE
          </Link>
          <span className="block bg-steel-900 text-brand-orange text-[10px] font-mono font-bold px-2.5 py-1 rounded w-max uppercase">
            {prod.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            {prod.title}
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            {prod.description}
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">TECHNICAL SPECIFICATIONS</h2>
              <div className="border border-steel-200 rounded overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-steel-950 text-white font-mono uppercase">
                    <tr>
                      <th className="p-3 border-r border-steel-800">PARAMETER</th>
                      <th className="p-3">VERIFIED SPECIFICATION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-steel-200 text-steel-800">
                    {Object.entries(specs).map(([key, val]) => (
                      <tr key={key} className="hover:bg-steel-50">
                        <td className="p-3 font-bold font-mono border-r border-steel-200 text-steel-950">{key}</td>
                        <td className="p-3 font-medium">{String(val)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-6 bg-steel-50 border border-steel-200 rounded space-y-3">
              <h3 className="text-sm font-bold font-mono text-steel-950 uppercase flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-orange" />
                <span>QUALITY ASSURANCE & STANDARDS</span>
              </h3>
              <p className="text-xs text-steel-600 leading-relaxed">
                Fabricated inside our 15,000 sqm plant in Hamriyah Free Zone, Sharjah under ISO 9001, ISO 14001, and ISO 45001 procedures. 100% inspection pass guarantee prior to site delivery.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LeadForm
              sourcePage={`product_${prod.slug}`}
              defaultService={`Product Inquiry: ${prod.title}`}
              title={`Request Quotation for ${prod.title}`}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
