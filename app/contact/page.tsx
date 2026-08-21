import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import Badge from '@/components/ui/Badge';
import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Al Nawras Steel ME Sharjah UAE',
  description: 'Contact Al Nawras Steel ME at Hamriyah Free Zone, Sharjah, UAE. Phone: +971 6 527 7885 | Email: admin@alnawrassteel.com.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title="GET IN TOUCH WITH OUR TEAM"
        eyebrow="SHARJAH HEADQUARTERS & PLANT"
        description="Reach out to our engineering and commercial department in Hamriyah Free Zone, Sharjah, UAE for quotations, technical inquiries, or facility visits."
        badgeText="CONTACT US"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: '+971 6 527 7885', label: 'Main Telephone' },
          { value: 'Plot 1L-28,29', label: 'Hamriyah Free Zone' },
          { value: 'Sharjah, UAE', label: 'Plant Location' },
        ]}
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Info Column */}
            <div className="lg:col-span-5 space-y-8 font-mono">
              <div className="space-y-4">
                <Badge variant="mono">[DIRECT CONTACT DETAILS]</Badge>
                <h2 className="text-2xl font-bold font-mono text-white uppercase">
                  SHARJAH PLANT & HEADQUARTERS
                </h2>

                <div className="p-6 bg-industrial-dark border border-industrial-border rounded-lg space-y-6 text-xs text-gray-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-industrial-red-bright shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold text-white text-sm font-mono">AL NAWRAS STEEL ME FZC</p>
                      <p>P.O. Box 41702, Hamriyah Free Zone</p>
                      <p>Plot no. 1L-28,29 — Sharjah, UAE</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-industrial-border pt-4">
                    <Phone className="w-5 h-5 text-industrial-red-bright shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold text-white font-mono">TELEPHONE & WHATSAPP</p>
                      <p><a href="tel:+97165277885" className="hover:text-white">+971 6 527 7885</a></p>
                      <p><a href="tel:+971506344624" className="hover:text-white text-industrial-muted">+971 50 634 4624</a></p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-industrial-border pt-4">
                    <Mail className="w-5 h-5 text-industrial-red-bright shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold text-white font-mono">EMAIL ENQUIRIES</p>
                      <p><a href="mailto:admin@alnawrassteel.com" className="hover:text-white">admin@alnawrassteel.com</a></p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-industrial-dark border border-industrial-border rounded-lg border-l-4 border-industrial-red space-y-2">
                <h3 className="text-sm font-bold font-mono text-white uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-industrial-red-bright" />
                  <span>VISIT OUR 15,000 SQM FACILITY</span>
                </h3>
                <p className="text-xs text-industrial-muted leading-relaxed font-sans">
                  Client visits and third-party inspection tours are welcome by appointment at our Hamriyah Free Zone plant in Sharjah.
                </p>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <QuoteForm sourcePage="contact_page" title="SEND US A DIRECT INQUIRY" />
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}

