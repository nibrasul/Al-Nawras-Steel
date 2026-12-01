import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Al Nawras Steel ME Sharjah UAE',
  description:
    'Contact Al Nawras Steel ME at Hamriyah Free Zone, Sharjah, UAE. Phone: +971 6 527 7885 | Email: admin@alnawrassteel.com.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <Header />

      <PageHero
        theme="light"
        badgeText="Contact"
        eyebrow="Sharjah Headquarters & Plant"
        title="Get in touch with our team"
        description="Reach our engineering and commercial department in Hamriyah Free Zone, Sharjah, UAE for quotations, technical inquiries, or facility visits."
        primaryCtaText="Request a Quote"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: '+971 6 527 7885', label: 'Main Telephone' },
          { value: 'Plot 1L-28,29', label: 'Hamriyah Free Zone' },
          { value: 'Sharjah, UAE', label: 'Plant Location' },
        ]}
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-20 sm:py-24 bg-white">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite-500">
                <span className="text-accent-red font-semibold">01</span> / Direct Contact Details
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-graphite-900">
                Sharjah Plant &amp; Headquarters
              </h2>

              <div className="divide-y divide-canvas-border border-t border-b border-canvas-border text-sm">
                <div className="py-5 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-accent-red shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-graphite-900">Al Nawras Steel Middle East FZC</p>
                    <p className="text-graphite-500">P.O. Box 41702, Hamriyah Free Zone</p>
                    <p className="text-graphite-500">Plot no. 1L-28,29 — Sharjah, UAE</p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-accent-red shrink-0 mt-0.5" />
                  <div className="space-y-1 font-mono text-xs">
                    <p className="font-sans font-semibold text-sm text-graphite-900 mb-1">
                      Telephone &amp; WhatsApp
                    </p>
                    <p>
                      <a href="tel:+97165277885" className="text-graphite-700 hover:text-accent-red">
                        +971 6 527 7885
                      </a>
                    </p>
                    <p>
                      <a href="tel:+971506344624" className="text-graphite-500 hover:text-accent-red">
                        +971 50 634 4624
                      </a>
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-accent-red shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-graphite-900">Email Enquiries</p>
                    <p>
                      <a
                        href="mailto:admin@alnawrassteel.com"
                        className="font-mono text-xs text-graphite-700 hover:text-accent-red"
                      >
                        admin@alnawrassteel.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-canvas-warm border-l-2 border-accent-red space-y-2">
                <h3 className="text-sm font-semibold text-graphite-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent-red" />
                  <span>Visit Our Sharjah Facility</span>
                </h3>
                <p className="text-xs sm:text-sm text-graphite-500 leading-relaxed">
                  Client technical audits, drawing reviews, and mock assembly inspections can be arranged by appointment at our Hamriyah Free Zone plant.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteForm
                sourcePage="contact_page"
                title="Send a Direct Enquiry"
                subtitle="Our commercial and engineering team will review your inquiry."
              />
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
