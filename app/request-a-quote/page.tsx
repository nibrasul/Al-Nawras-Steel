import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { ShieldCheck, Award, FileText } from 'lucide-react';

export const metadata = {
  title: 'Request a Quotation | Al Nawras Steel ME Sharjah',
  description: 'Submit your steel fabrication drawings, mud tank system specs, or piping requirements to receive a technical quotation from Al Nawras Steel ME.',
};

export default function RequestQuotePage() {
  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
            COMMERCIAL & ENGINEERING TENDER SUBMISSION
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            REQUEST A FORMAL QUOTATION
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            Provide your project specifications below. All RFQs are processed directly through our secure CRM lead queue for engineering review.
          </p>
        </div>
      </section>

      {/* Form Container */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <LeadForm
            sourcePage="rfq_dedicated_page"
            title="Project Quotation Request Form"
            subtitle="Fill out the form below and our estimation team will analyze your specifications."
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
