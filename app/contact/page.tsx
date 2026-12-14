import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import Badge from '@/components/ui/Badge';
import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Sharjah, UAE',
  description: 'Contact Al Nawras Steel ME at Hamriyah Free Zone, Sharjah, UAE. Phone: +971 6 527 7885 | Email: admin@alnawrassteel.com.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-[#1D2330] font-sans">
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

      <section className="py-16 sm:py-24 bg-white border-b border-[#E4E6EA]">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-0.5 bg-[#C8202F]" />
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#C8202F]">
                    DIRECT CONTACT DETAILS
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold font-display text-[#001F5B] uppercase">
                  SHARJAH PLANT &amp; HEADQUARTERS
                </h2>

                <div className="p-6 bg-[#F5F7FA] border border-[#B9C2D3]/60 rounded-sm space-y-6 text-xs sm:text-sm text-[#475569]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#C8202F] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-extrabold text-[#001F5B] text-sm font-display">AL NAWRAS STEEL ME FZC</p>
                      <p>P.O. Box 41702, Hamriyah Free Zone</p>
                      <p>Plot no. 1L-28,29 — Sharjah, UAE</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#E4E6EA] pt-4">
                    <Phone className="w-5 h-5 text-[#C8202F] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold text-[#001F5B] font-display text-xs uppercase tracking-wider">TELEPHONE &amp; WHATSAPP</p>
                      <p><a href="tel:+97165277885" className="hover:text-[#001F5B] font-mono">+971 6 527 7885</a></p>
                      <p><a href="tel:+971506344624" className="hover:text-[#001F5B] font-mono text-[#64748B]">+971 50 634 4624</a></p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#E4E6EA] pt-4">
                    <Mail className="w-5 h-5 text-[#C8202F] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold text-[#001F5B] font-display text-xs uppercase tracking-wider">EMAIL ENQUIRIES</p>
                      <p><a href="mailto:admin@alnawrassteel.com" className="hover:text-[#001F5B] font-mono">admin@alnawrassteel.com</a></p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#001F5B] text-white rounded-sm border-l-4 border-[#C8202F] space-y-2">
                <h3 className="text-sm font-bold font-display text-white uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C8202F]" />
                  <span>VISIT OUR 15,000 SQM FACILITY</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#E4E6EA] leading-relaxed font-sans">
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

