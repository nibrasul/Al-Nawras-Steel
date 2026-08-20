import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Al Nawras Steel ME Sharjah UAE',
  description: 'Contact Al Nawras Steel ME at Hamriyah Free Zone, Sharjah, UAE. Phone: +971 6 527 7885 | Email: admin@alnawrassteel.com.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
            SHARJAH HEADQUARTERS
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            GET IN TOUCH WITH OUR TEAM
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            Reach out to our engineering and commercial department in Hamriyah Free Zone, Sharjah, UAE for quotations, technical inquiries, or facility visits.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">OFFICE & PLANT ADDRESS</h2>
              
              <div className="p-6 bg-steel-50 border border-steel-200 rounded space-y-4 text-xs text-steel-800">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold text-steel-950 font-mono text-sm">AL NAWRAS STEEL ME FZC</p>
                    <p>P.O. Box 41702, Hamriyah Free Zone</p>
                    <p>Plot no. 1L-28,29 — Sharjah, UAE</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-steel-200 pt-4">
                  <Phone className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold text-steel-950 font-mono">TELEPHONE & MOBILE</p>
                    <p><a href="tel:+97165277885" className="hover:text-brand-orange">+971 6 527 7885</a></p>
                    <p><a href="tel:+971506344624" className="hover:text-brand-orange text-steel-600">+971 50 634 4624</a></p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-steel-200 pt-4">
                  <Mail className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold text-steel-950 font-mono">EMAIL ENQUIRIES</p>
                    <p><a href="mailto:admin@alnawrassteel.com" className="hover:text-brand-orange">admin@alnawrassteel.com</a></p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-steel-950 text-white rounded border-l-4 border-brand-orange space-y-2">
              <h3 className="text-sm font-bold font-mono uppercase">VISIT OUR 15,000 SQM FACILITY</h3>
              <p className="text-xs text-steel-300 leading-relaxed">
                Client visits and third-party inspection tours are welcome by appointment at our Hamriyah Free Zone facility in Sharjah.
              </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <LeadForm sourcePage="contact_page" title="Leave Us a Message" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
