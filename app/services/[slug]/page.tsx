import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import JsonLd from '@/components/seo/JsonLd';
import { getServiceBySlug } from '@/lib/content';
import { CheckCircle2, ShieldCheck, Layers } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = await getServiceBySlug(params.slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.title} | Al Nawras Steel ME Services`,
    description: service.description,
  };
}

export default async function SingleServicePage({ params }: { params: { slug: string } }) {
  const service = await getServiceBySlug(params.slug);
  if (!service) notFound();

  const processSteps = service.process
    ? service.process.split('->').map((s) => s.trim()).filter(Boolean)
    : [];

  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <JsonLd type="Service" data={service} />
      <Header />

      <PageHero
        theme="dark"
        badgeText="Service Specification"
        eyebrow="Fabrication Capability"
        title={service.title}
        description={service.description}
        primaryCtaText="Request a Quote"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="All 12 Services"
        secondaryCtaHref="/services"
        stats={[
          { value: 'ISO 9001:2015', label: 'Quality Management' },
          { value: 'SA 2.5', label: 'In-House Blasting' },
          { value: 'Sharjah, UAE', label: 'Hamriyah Free Zone' },
        ]}
        breadcrumbs={[
          { label: 'Services', href: '/services' },
          { label: service.title },
        ]}
      />

      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-4">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                  <span className="text-accent-red font-semibold">01</span> / Technical Overview
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-graphite-900">
                  Plant capabilities &amp; quality controls
                </h2>
                <p className="text-base text-graphite-600 leading-relaxed">
                  Executed within our facility in Hamriyah Free Zone, Sharjah, UAE under ISO 9001 quality management procedures and backed by experienced fabricators, certified welders, and NDT inspection routines.
                </p>
              </div>

              {processSteps.length > 0 && (
                <div className="space-y-4">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                    <span className="text-accent-red font-semibold">02</span> / Engineering Workflow
                  </div>
                  <div className="divide-y divide-canvas-border border-t border-b border-canvas-border">
                    {processSteps.map((step, idx) => (
                      <div key={idx} className="py-4 flex items-center gap-4">
                        <span className="text-xs font-mono font-semibold text-accent-red w-6 shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-graphite-900">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.materials && (
                <div className="space-y-3">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                    <span className="text-accent-red font-semibold">03</span> / Materials &amp; Scope
                  </div>
                  <div className="p-5 bg-canvas-warm border border-canvas-border flex items-start gap-3">
                    <Layers className="w-5 h-5 text-accent-red shrink-0 mt-0.5" />
                    <div className="text-sm sm:text-base text-graphite-800 font-medium">
                      {service.materials}
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-canvas-border">
                <div className="p-5 bg-canvas-warm border border-canvas-border space-y-1.5">
                  <ShieldCheck className="w-5 h-5 text-accent-red" />
                  <div className="text-sm font-semibold text-graphite-900">ISO 9001 / 14001 / 45001</div>
                  <p className="text-xs text-graphite-500">
                    Full material traceability and HSE governance on every job order.
                  </p>
                </div>
                <div className="p-5 bg-canvas-warm border border-canvas-border space-y-1.5">
                  <CheckCircle2 className="w-5 h-5 text-accent-red" />
                  <div className="text-sm font-semibold text-graphite-900">NDT &amp; Surface Prep</div>
                  <p className="text-xs text-graphite-500">
                    In-house SA 2.5 grit blasting, industrial coating, and inspection support.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <QuoteForm
                sourcePage={`service_${service.slug}`}
                defaultService={service.title}
                title={`Quote: ${service.title}`}
                subtitle="Submit your technical drawings or specifications for estimation."
              />
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
