import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import ProductCard from '@/components/ui/ProductCard';
import { prisma } from '@/lib/db';

export const metadata = {
  title: 'B2B Product Catalogue | Al Nawras Steel ME Sharjah',
  description: 'Browse verified B2B fabricated steel products including Mud Tank Skids, PSL 1 Substructure Masts, and industrial structural assemblies.',
};

export default async function ProductsPage() {
  let products: Awaited<ReturnType<typeof prisma.product.findMany>> = [];
  try {
    products = await prisma.product.findMany();
  } catch {
    products = [];
  }

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title="B2B INDUSTRIAL PRODUCT CATALOGUE"
        eyebrow="FABRICATED EQUIPMENT & UNITS"
        description="Browse standard and custom-fabricated equipment units, mud tank skids, and PSL 1 substructure frames. Request technical datasheets or custom quotations."
        badgeText="PRODUCT MATRIX"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: 'PSL 1', label: 'API Certified Spec' },
          { value: 'SA 2.5', label: 'In-House Coating' },
          { value: '15,000 m²', label: 'Sharjah Facility' },
        ]}
        breadcrumbs={[{ label: 'Products' }]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="PRODUCTS"
            eyebrow="EQUIPMENT CATALOGUE"
            title="FABRICATED B2B UNITS &"
            titleAccent="EQUIPMENT"
            description="High-durability skid units, mud tank systems, and PSL 1 substructure frames manufactured in our Sharjah plant."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {products.map((prod) => (
              <ProductCard
                key={prod.id}
                slug={prod.slug}
                title={prod.title}
                category={prod.category}
                description={prod.description}
                specifications={prod.specifications}
              />
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}

