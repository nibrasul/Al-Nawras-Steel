import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';

export const metadata = {
  title: 'Request a Quotation | Al Nawras Steel ME Sharjah',
  description: 'Submit your steel fabrication drawings, mud tank system specs, or piping requirements to receive a technical quotation from Al Nawras Steel ME.',
};

export default function RequestQuotePage() {
  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title="REQUEST A FORMAL TECHNICAL QUOTATION"
        eyebrow="COMMERCIAL & ENGINEERING TENDER SUBMISSION"
        description="Provide your project specifications below. All RFQs are logged directly into our CRM queue for engineering review and quotation."
        badgeText="TENDER SUBMISSION"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="EXPLORE SERVICES"
        primaryCtaHref="/services"
        stats={[
          { value: '24-48 HRS', label: 'Response Target' },
          { value: '100% SECURE', label: 'CRM Lead Processing' },
          { value: 'Sharjah, UAE', label: 'Engineering Team' },
        ]}
        breadcrumbs={[{ label: 'Request a Quote' }]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="md">
          <QuoteForm
            sourcePage="rfq_dedicated_page"
            title="PROJECT QUOTATION REQUEST FORM"
            subtitle="Fill out the form below and our estimation department in Sharjah will analyze your drawings and scope."
          />
        </Container>
      </section>

      <Footer />
    </div>
  );
}

