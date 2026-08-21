import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import Badge from '@/components/ui/Badge';
import { prisma } from '@/lib/db';
import { ShieldCheck } from 'lucide-react';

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
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title={prod.title}
        eyebrow={`PRODUCT CATEGORY: ${prod.category.toUpperCase()}`}
        description={prod.description}
        badgeText={prod.category}
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="EXPLORE ALL PRODUCTS"
        secondaryCtaHref="/products"
        breadcrumbs={[
          { label: 'Products', href: '/products' },
          { label: prod.title },
        ]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <div className="border-l-2 border-industrial-red pl-4">
                  <h2 className="text-xl font-bold font-mono text-white uppercase">TECHNICAL SPECIFICATIONS MATRIX</h2>
                </div>

                <div className="border border-industrial-border rounded-lg overflow-hidden font-mono shadow-industrial-subtle">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-industrial-dark text-industrial-red-bright uppercase border-b border-industrial-border">
                      <tr>
                        <th className="p-4 border-r border-industrial-border">PARAMETER</th>
                        <th className="p-4">VERIFIED SPECIFICATION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-industrial-border text-gray-300">
                      {Object.entries(specs).map(([key, val]) => (
                        <tr key={key} className="hover:bg-industrial-dark/60">
                          <td className="p-4 font-bold border-r border-industrial-border text-white">{key}</td>
                          <td className="p-4 text-industrial-muted">{String(val)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="p-6 bg-industrial-dark border border-industrial-border rounded-lg border-l-4 border-industrial-red space-y-2">
                <h4 className="text-sm font-bold font-mono text-white uppercase flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-industrial-red-bright" />
                  <span>QUALITY ASSURANCE & STANDARDS</span>
                </h4>
                <p className="text-xs text-industrial-muted leading-relaxed font-sans">
                  Fabricated inside our 15,000 sqm plant in Hamriyah Free Zone, Sharjah under ISO 9001, ISO 14001, and ISO 45001 procedures. 100% inspection pass guarantee prior to site delivery.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <QuoteForm
                  sourcePage={`product_${prod.slug}`}
                  defaultProduct={prod.title}
                  title={`REQUEST QUOTE FOR ${prod.title.toUpperCase()}`}
                  subtitle="Submit your required quantity and delivery schedule to our Sharjah technical department."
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

