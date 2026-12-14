import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import Badge from '@/components/ui/Badge';
import JsonLd from '@/components/seo/JsonLd';
import { getServiceBySlug, getIndustries } from '@/lib/content';
import { CheckCircle2, ShieldCheck, Layers, Cpu, Wrench, ArrowRight } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = await getServiceBySlug(params.slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.title} | Services`,
    description: service.description,
  };
}

export default async function SingleServicePage({ params }: { params: { slug: string } }) {
  const [service, allIndustries] = await Promise.all([
    getServiceBySlug(params.slug),
    getIndustries(),
  ]);
  const industries = allIndustries.slice(0, 4);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-[#1D2330] font-sans">
      <JsonLd type="Service" data={service} />
      <Header />

      <PageHero
        title={service.title}
        eyebrow="VERIFIED FABRICATION SOLUTION"
        description={service.description}
        badgeText="SERVICE SPEC"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        videoUrl="/videos/steel.mp4"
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

      <section className="py-16 sm:py-24 bg-white border-b border-[#E4E6EA]">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-0.5 bg-[#C8202F]" />
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#C8202F]">
                    TECHNICAL OVERVIEW
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#001F5B] uppercase">
                  PLANT CAPABILITIES &amp; QUALITY CONTROLS
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
                  Executed within our 15,000 sqm plant in Hamriyah Free Zone, Sharjah, UAE. Built in strict compliance with ISO 9001 quality management procedures and backed by experienced fabricators, certified welders, and full NDT inspection routines.
                </p>
              </div>

              {service.process && (
                <div className="space-y-4">
                  <div className="border-l-2 border-[#C8202F] pl-4">
                    <h3 className="text-xl font-extrabold font-display text-[#001F5B] uppercase">ENGINEERING WORKFLOW</h3>
                    <p className="text-xs sm:text-sm text-[#475569]">Step-by-step production flow from shop drawing release to final dispatch.</p>
                  </div>
                  <div className="bg-[#F5F7FA] border border-[#B9C2D3]/60 rounded-sm p-6 font-sans text-sm text-[#1D2330] leading-relaxed">
                    {service.process}
                  </div>
                </div>
              )}

              {service.materials && (
                <div className="space-y-4">
                  <div className="border-l-2 border-[#C8202F] pl-4">
                    <h3 className="text-xl font-extrabold font-display text-[#001F5B] uppercase">MATERIALS &amp; TECHNICAL SPECS</h3>
                  </div>
                  <div className="p-5 bg-[#F5F7FA] border border-[#B9C2D3]/60 rounded-sm text-xs sm:text-sm font-sans text-[#001F5B] font-semibold">
                    <span className="text-[#C8202F] font-mono font-bold uppercase mr-1.5">HANDLED MATERIALS:</span>
                    {service.materials}
                  </div>
                </div>
              )}

              <div className="p-6 bg-[#001F5B] text-white rounded-sm border-l-4 border-[#C8202F] space-y-2">
                <h4 className="text-sm font-bold font-display text-white uppercase flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#C8202F]" />
                  <span>ISO 9001 / ISO 14001 / ISO 45001 COMPLIANCE</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#E4E6EA] leading-relaxed font-sans">
                  All fabrication work adheres strictly to QMS procedures, guaranteeing reliable structural performance and safety compliance.
                </p>
              </div>

              <div className="space-y-4">
                <div className="border-l-2 border-[#C8202F] pl-4">
                  <h3 className="text-xl font-extrabold font-display text-[#001F5B] uppercase">APPLICABLE INDUSTRIES</h3>
                  <p className="text-xs sm:text-sm text-[#475569]">Core industrial sectors where {service.title} is deployed.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {industries.map((ind) => (
                    <Link
                      key={ind.id}
                      href={`/industries/${ind.slug}`}
                      className="p-4 bg-[#F5F7FA] border border-[#B9C2D3]/60 hover:border-[#001F5B] rounded-sm transition block group"
                    >
                      <h4 className="text-xs font-bold font-display text-[#001F5B] group-hover:text-[#C8202F] transition uppercase mb-1 flex items-center justify-between">
                        <span>{ind.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                      </h4>
                      <p className="text-xs text-[#475569] line-clamp-2 font-sans">{ind.metaDesc}</p>
                    </Link>
                  ))}
                </div>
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

