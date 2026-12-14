import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import Link from 'next/link';

export const metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions governing use of the Al Nawras Steel Middle East FZC website and enquiry submissions.',
};

const SECTIONS = [
  {
    title: 'Contact Form',
    body: 'The information you provide through our contact form will be used solely for the purpose of responding to your inquiries or requests. We respect your privacy and will handle your information in accordance with our Privacy Policy.',
  },
  {
    title: 'Accuracy of Information',
    body: 'While we strive to provide accurate and up-to-date information on our website, we make no warranties or representations of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the information, products, services, or related graphics on our website. Any reliance you place on such information is therefore strictly at your own risk.',
  },
  {
    title: 'Intellectual Property',
    body: 'The content on our website, including but not limited to text, graphics, logos, images, and software, is the property of Al Nawras Steel Middle East FZC and is protected by intellectual property laws. You may not reproduce, distribute, modify, transmit, or use any part of our website without prior written consent from us.',
  },
  {
    title: 'External Links',
    body: 'Our website may contain links to external websites that are not controlled or maintained by Al Nawras Steel Middle East FZC. We do not endorse or assume responsibility for the content, privacy policies, or practices of any third-party websites. Your use of any linked website is at your own risk.',
  },
  {
    title: 'Limitation of Liability',
    body: 'In no event shall Al Nawras Steel Middle East FZC be liable for any direct, indirect, incidental, consequential, or special damages arising out of or in connection with your use of our website or the information provided through our contact form.',
  },
  {
    title: 'Modifications',
    body: 'Al Nawras Steel Middle East FZC reserves the right to modify, suspend, or discontinue any part or all of our website, including these Terms and Conditions, at any time without prior notice. It is your responsibility to review these Terms and Conditions periodically for any changes.',
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-white text-[#1D2330] font-sans">
      <Header />

      <PageHero
        title="TERMS & CONDITIONS"
        eyebrow="LEGAL & GOVERNANCE"
        description="Please read these Terms and Conditions carefully before using our website and submitting your information through the contact form."
        bgImage="/images/hero-bg.jpg"
        showVideo={false}
        primaryCtaText="CONTACT SHARJAH PLANT"
        primaryCtaHref="/contact"
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="py-16 sm:py-24 bg-[#F5F7FA] border-b border-[#B9C2D3]/50">
        <Container size="md">
          <div className="bg-white border border-[#B9C2D3]/80 rounded-sm p-8 sm:p-12 space-y-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-brand-gradient-bar" />

            <div className="space-y-3 border-b border-[#E4E6EA] pb-6">
              <div className="text-xs font-mono font-semibold uppercase tracking-widest text-[#C8202F]">
                LAST UPDATED 10 JULY 2023 • VERSION 1.0
              </div>
              <p className="text-sm sm:text-base text-[#1D2330] leading-relaxed font-sans">
                Please read these Terms and Conditions carefully before using our website and submitting your information through the contact form.
              </p>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans">
                By accessing or using our website, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please refrain from using our website.
              </p>
            </div>

            <div className="space-y-6">
              {SECTIONS.map((sec, idx) => (
                <div key={sec.title} className="space-y-2">
                  <h2 className="text-lg font-extrabold font-display uppercase tracking-tight text-[#001F5B] flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#C8202F]">0{idx + 1}</span>
                    <span>{sec.title}</span>
                  </h2>
                  <p className="text-sm text-[#475569] leading-relaxed font-sans pl-7">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#F5F7FA] border-l-4 border-[#001F5B] p-6 rounded-r-sm space-y-2 text-sm text-[#1D2330] font-sans">
              <p className="font-medium">
                By submitting your information through our contact form, you acknowledge that you have read, understood, and agree to these Terms and Conditions.
              </p>
              <p className="text-[#475569]">
                If you have any questions or concerns about these Terms and Conditions, please contact us through our{' '}
                <Link href="/contact" className="text-[#001F5B] font-semibold hover:text-[#C8202F] underline">
                  Contact Page
                </Link>{' '}
                or at{' '}
                <a href="mailto:admin@alnawrassteel.com" className="font-mono text-xs text-[#001F5B] hover:text-[#C8202F] underline">
                  admin@alnawrassteel.com
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
