import React from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { prisma } from '@/lib/db';
import { ArrowRight, FileText } from 'lucide-react';

export const metadata = {
  title: 'B2B Product Catalogue | Al Nawras Steel ME Sharjah',
  description: 'Browse verified B2B fabricated steel products including Mud Tank Skids, PSL 1 Substructure Masts, and industrial structural assemblies.',
};

export default async function ProductsPage() {
  const products = await prisma.product.findMany();

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
            MODEL A — B2B PRODUCT CATALOGUE & SPECIFICATIONS
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            INDUSTRIAL STEEL PRODUCT CATALOGUE
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            Browse standard and custom-fabricated equipment units, mud tank skids, and PSL 1 substructure frames. Request technical datasheets or custom quotations.
          </p>
        </div>
      </section>

      {/* Product List */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((prod) => (
            <div key={prod.id} className="bg-steel-50 border border-steel-200 rounded p-6 flex flex-col justify-between hover:border-brand-orange shadow-sm transition">
              <div className="space-y-3">
                <span className="inline-block bg-steel-900 text-brand-orange text-[10px] font-mono font-bold px-2.5 py-1 rounded uppercase">
                  {prod.category}
                </span>
                <h2 className="text-xl font-bold font-mono text-steel-950">{prod.title}</h2>
                <p className="text-xs text-steel-600 leading-relaxed">{prod.description}</p>
                {prod.specifications && (
                  <div className="p-4 bg-white border border-steel-200 rounded text-xs space-y-1 font-mono">
                    <div className="font-bold text-steel-900 uppercase">SPECIFICATIONS MATRIX:</div>
                    {Object.entries(JSON.parse(prod.specifications)).map(([k, v]) => (
                      <div key={k} className="flex justify-between text-steel-700">
                        <span>{k}:</span>
                        <span className="font-bold text-steel-950">{String(v)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-6">
                <Link
                  href={`/products/${prod.slug}`}
                  className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold uppercase py-3 px-4 rounded text-center block transition"
                >
                  REQUEST PRODUCT QUOTE & SPECS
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
