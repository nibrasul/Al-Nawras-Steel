import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import QuoteForm from '@/components/forms/QuoteForm';
import { CheckCircle2, Mail, MapPin } from 'lucide-react';

export const metadata = {
  title: 'Careers',
  description:
    'Explore engineering, welding, fabrication, CNC machining, NDT inspection, and surface coating careers at Al Nawras Steel ME in Sharjah, UAE.',
};

const DISCIPLINES = [
  {
    title: '6G Certified Welders (GTAW / SMAW)',
    dept: 'Fabrication & Piping',
    location: 'Hamriyah Free Zone, Sharjah',
  },
  {
    title: 'Structural Steel Fabricators & Fitters',
    dept: 'Heavy Steel Structures',
    location: 'Hamriyah Free Zone, Sharjah',
  },
  {
    title: 'CNC Plasma & Machining Operators',
    dept: 'Precision Cutting & Machining',
    location: 'Hamriyah Free Zone, Sharjah',
  },
  {
    title: 'QA / QC & NDT Inspectors',
    dept: 'Quality Management (ISO 9001)',
    location: 'Hamriyah Free Zone, Sharjah',
  },
  {
    title: 'SA 2.5 Grit Blasting & Coating Applicators',
    dept: 'Surface Treatment Bay',
    location: 'Hamriyah Free Zone, Sharjah',
  },
  {
    title: 'Rigging, Erection & HSE Supervisors',
    dept: 'Site Operations (ISO 45001)',
    location: 'Sharjah / UAE Sites',
  },
];

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white text-[#1D2330] font-sans">
      <Header />

      <PageHero
        title="CAREERS AT AL NAWRAS STEEL"
        eyebrow="JOIN OUR ENGINEERING WORKFORCE"
        description="We welcome applications from experienced fabrication engineers, certified welders, NDT inspectors, and site specialists at our Sharjah facility."
        badgeText="CAREERS"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="LINKEDIN TALENT"
        primaryCtaHref="/talent"
        breadcrumbs={[{ label: 'Careers' }]}
      />

      <section className="py-16 sm:py-24 bg-white border-b border-[#E4E6EA]">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              <SectionHeader
                eyebrow="TECHNICAL DISCIPLINES"
                title="CORE FABRICATION &"
                titleAccent="ENGINEERING ROLES"
                description="Submit your profile or send your CV directly to our HR & Administration desk."
                theme="light"
              />

              <div className="divide-y divide-[#E4E6EA] border-t border-b border-[#E4E6EA]">
                {DISCIPLINES.map((role) => (
                  <div key={role.title} className="py-5 space-y-1">
                    <h3 className="text-base font-extrabold font-display text-[#001F5B] flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C8202F] shrink-0" />
                      <span>{role.title}</span>
                    </h3>
                    <div className="text-xs font-mono text-[#475569] pl-6">
                      {role.dept} • {role.location}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-[#F5F7FA] border border-[#B9C2D3]/60 rounded-sm space-y-2 text-xs">
                <div className="font-display font-bold text-[#001F5B] flex items-center gap-2 uppercase">
                  <Mail className="w-4 h-4 text-[#C8202F]" />
                  <span>Direct CV Submission</span>
                </div>
                <p className="text-[#475569] font-sans text-xs sm:text-sm">
                  Send your CV and trade certifications to{' '}
                  <a href="mailto:admin@alnawrassteel.com" className="font-mono text-[#001F5B] font-semibold hover:text-[#C8202F] hover:underline">
                    admin@alnawrassteel.com
                  </a>{' '}
                  or visit{' '}
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[#1D2330]">
                    <MapPin className="w-3 h-3 text-[#C8202F]" /> Plot 1L-28,29, Hamriyah Free Zone, Sharjah.
                  </span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <QuoteForm
                sourcePage="careers_application"
                title="CAREER & TALENT INQUIRY"
                subtitle="Share your contact details, trade/engineering discipline, and experience."
              />
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
