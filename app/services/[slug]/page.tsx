import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import Badge from '@/components/ui/Badge';
import JsonLd from '@/components/seo/JsonLd';
import { prisma } from '@/lib/db';
import { CheckCircle2, ShieldCheck, Layers, Cpu, Wrench } from 'lucide-react';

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
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <JsonLd type="Service" data={service} />
      <Header />

      <PageHero
        title={service.title}
        eyebrow="VERIFIED FABRICATION SOLUTION"
        description={service.description}
        badgeText="SERVICE SPEC"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        videoUrl="/videos/engiering.mp4"
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="EXPLORE ALL SERVICES"
        secondaryCtaHref="/services"
        stats={[
          { value: '100% NDT', label: 'Testing Compliance' },
          { value: 'SA 2.5', label: 'Grit Blasting Bay' },
          { value: '15,000 m²', label: 'Sharjah Facility' },
        ]}
        breadcrumbs={[
          { label: 'Services', href: '/services' },
          { label: service.title },
        ]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <Badge variant="mono">[TECHNICAL OVERVIEW]</Badge>
                <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white uppercase">
                  PLANT CAPABILITIES & QUALITY CONTROLS
                </h2>
                <p className="text-sm sm:text-base text-industrial-muted leading-relaxed font-sans">
                  Executed within our 15,000 sqm plant in Hamriyah Free Zone, Sharjah, UAE. Built in strict compliance with ISO 9001 quality management procedures and backed by experienced fabricators, certified welders, and full NDT inspection routines.
                </p>
              </div>

              {service.process && (
                <div className="space-y-4">
                  <div className="border-l-2 border-industrial-red pl-4">
                    <h3 className="text-xl font-bold font-mono text-white uppercase">ENGINEERING WORKFLOW</h3>
                    <p className="text-xs text-industrial-muted">Step-by-step production flow from shop drawing release to final dispatch.</p>
                  </div>
                  <div className="bg-industrial-dark border border-industrial-border rounded-lg p-6 font-mono text-xs text-gray-200 leading-relaxed">
                    {service.process}
                  </div>
                </div>
              )}

              {service.materials && (
                <div className="space-y-4">
                  <div className="border-l-2 border-industrial-red pl-4">
                    <h3 className="text-xl font-bold font-mono text-white uppercase">MATERIALS & TECHNICAL SPECS</h3>
                  </div>
                  <div className="p-5 bg-industrial-dark border border-industrial-border rounded-lg text-xs font-mono text-industrial-red-bright font-bold">
                    <span className="text-industrial-muted uppercase">HANDLED MATERIALS: </span>
                    {service.materials}
                  </div>
                </div>
              )}

              <div className="p-6 bg-industrial-dark border border-industrial-border rounded-lg border-l-4 border-industrial-red space-y-2">
                <h4 className="text-sm font-bold font-mono text-white uppercase flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-industrial-red-bright" />
                  <span>ISO 9001 / ISO 14001 / ISO 45001 COMPLIANCE</span>
                </h4>
                <p className="text-xs text-industrial-muted leading-relaxed font-sans">
                  All fabrication work adheres strictly to QMS procedures established since 2021, guaranteeing reliable structural performance and safety compliance.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <QuoteForm
                  sourcePage={`service_${service.slug}`}
                  defaultService={service.title}
                  title={`INQUIRE ABOUT ${service.title.toUpperCase()}`}
                  subtitle="Submit your engineering specifications directly to our Sharjah technical department."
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

