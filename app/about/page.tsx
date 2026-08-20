import React from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { Award, ShieldCheck, Factory, Users, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'About Us | Al Nawras Steel ME | 30+ Years Steel Fabrication UAE',
  description: 'Learn about Al Nawras Steel ME, operating since 1986 in Sharjah, UAE with a 15,000 sqm plant, 150+ professionals, and ISO 9001, ISO 14001, ISO 45001 certifications.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 bg-steel-900 border border-steel-800 px-3 py-1 rounded text-xs font-mono font-bold text-brand-orange">
            <Award className="w-4 h-4" />
            <span>ESTABLISHED 1986 • 30+ YEARS EXCELLENCE</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            ABOUT AL NAWRAS STEEL MIDDLE EAST
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            Driving excellence in steel fabrication through quality craftsmanship, experienced technical personnel, and state-of-the-art facilities in Hamriyah Free Zone, Sharjah, UAE.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">OUR COMPANY STORY</h2>
              <p className="text-xs sm:text-sm text-steel-700 leading-relaxed">
                At Al Nawras Steel Middle East FZC, we deliver top-quality steel fabrication services engineered to stand the test of time. Operating since 1986 with over 30 years of industry experience, quality has been our main driving force.
              </p>
              <p className="text-xs sm:text-sm text-steel-700 leading-relaxed">
                Our plant in Hamriyah Free Zone, Sharjah spans a total area of 15,000 sqm, complete with an in-house grit blasting and painting facility, CNC plasma cutting line, heavy overhead cranes, and machining lines to execute complex industrial projects.
              </p>
            </div>

            <div className="bg-steel-950 text-white p-6 rounded border-l-4 border-brand-orange space-y-3">
              <blockquote className="text-base italic text-steel-200">
                "We have built steadily, with quality being our main driving force, and are very proud of our reputation as one of the most reliable Fabrication Contractors in the UAE."
              </blockquote>
              <div className="text-xs font-mono font-bold text-brand-orange">— Shalvin Mendez | CEO, Al Nawras Steel</div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">OUR WORKFORCE (150+ PROFESSIONALS)</h2>
              <p className="text-xs sm:text-sm text-steel-700 leading-relaxed">
                Our workforce comprises over 150 highly skilled professionals including proficient foremen, fabricators, certified welders, fitters, machine operators, industrial painters, riggers, store personnel, NDT inspectors, and logistics experts supporting every project stage.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">QUALITY MANAGEMENT SYSTEM (QMS)</h2>
              <p className="text-xs sm:text-sm text-steel-700 leading-relaxed">
                Since 2021, our organization has continuously complied with internationally recognized quality, environmental, and safety standards:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-steel-50 border border-steel-200 rounded text-center space-y-1">
                  <ShieldCheck className="w-6 h-6 text-brand-orange mx-auto" />
                  <div className="text-sm font-bold font-mono text-steel-950">ISO 9001:2015</div>
                  <div className="text-[10px] text-steel-600 font-bold uppercase">Quality Management</div>
                </div>

                <div className="p-4 bg-steel-50 border border-steel-200 rounded text-center space-y-1">
                  <ShieldCheck className="w-6 h-6 text-brand-orange mx-auto" />
                  <div className="text-sm font-bold font-mono text-steel-950">ISO 14001:2015</div>
                  <div className="text-[10px] text-steel-600 font-bold uppercase">Environmental Standards</div>
                </div>

                <div className="p-4 bg-steel-50 border border-steel-200 rounded text-center space-y-1">
                  <ShieldCheck className="w-6 h-6 text-brand-orange mx-auto" />
                  <div className="text-sm font-bold font-mono text-steel-950">ISO 45001:2018</div>
                  <div className="text-[10px] text-steel-600 font-bold uppercase">Health & Safety</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LeadForm sourcePage="about_page" title="Enquire with Our Team" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
