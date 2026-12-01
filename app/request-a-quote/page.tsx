import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Request a Quotation | Al Nawras Steel ME Sharjah',
  description:
    'Submit your steel fabrication drawings, mud tank system specs, or piping requirements to receive a technical quotation from Al Nawras Steel ME.',
};

export default function RequestQuotePage() {
  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <Header />

      <PageHero
        theme="light"
        badgeText="Tender & RFQ Desk"
        eyebrow="Commercial & Engineering Submission"
        title="Request a formal technical quotation"
        description="Provide your project specifications below. All RFQs are persisted and queued for review by our Sharjah estimation and engineering team."
        secondaryCtaText="Explore Services"
        secondaryCtaHref="/services"
        stats={[
          { value: 'Direct RFQ', label: 'Engineering Review' },
          { value: 'CRM Queue', label: 'Persistent Lead Capture' },
          { value: 'Sharjah, UAE', label: 'Commercial Team' },
        ]}
        breadcrumbs={[{ label: 'Request a Quote' }]}
      />

      <section className="py-20 sm:py-24 bg-white">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                <span className="text-accent-red font-semibold">01</span> / Tender Guidance
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-graphite-900">
                Helpful details for faster estimation
              </h2>
              <ul className="space-y-3 text-sm text-graphite-600">
                {[
                  'Target industry sector and applicable standards (e.g., API PSL 1, ISO)',
                  'Material grades (Carbon Steel, Stainless 304/316, Alloy)',
                  'Surface preparation and coating system (e.g., SA 2.5, Epoxy)',
                  'Delivery location and target schedule',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent-red shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="p-5 bg-canvas-warm border border-canvas-border space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-graphite-900">
                  <ShieldCheck className="w-4 h-4 text-accent-red" />
                  <span>ISO 9001 • 14001 • 45001</span>
                </div>
                <p className="text-xs text-graphite-500 leading-relaxed">
                  Al Nawras Steel Middle East FZC • Plot 1L-28,29, Hamriyah Free Zone, Sharjah, UAE.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <QuoteForm
                sourcePage="rfq_dedicated_page"
                title="Project Quotation Request Form"
                subtitle="Fill out the form below and our estimation department in Sharjah will review your requirements."
              />
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
