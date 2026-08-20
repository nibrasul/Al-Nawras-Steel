import React from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LeadForm from '@/components/forms/LeadForm';
import { prisma } from '@/lib/db';
import { FileText, ExternalLink, Download, Calendar } from 'lucide-react';

export const metadata = {
  title: 'Insights & Quarterly Newsletters | Al Nawras Steel ME',
  description: 'Access quarterly industrial steel newsletters, company news, and curated LinkedIn highlights from Al Nawras Steel ME leadership.',
};

export default async function InsightsPage() {
  const newsletters = await prisma.newsletter.findMany();
  const linkedinPosts = await prisma.linkedInHighlight.findMany();

  return (
    <div className="min-h-screen bg-steel-50 font-sans text-steel-900 selection:bg-brand-orange selection:text-white">
      <Header />

      {/* Hero */}
      <section className="bg-steel-950 text-white py-16 border-b-2 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="text-xs font-mono font-bold text-brand-orange uppercase tracking-widest">
            KNOWLEDGE HUB & PUBLICATIONS
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight">
            INSIGHTS & QUARTERLY NEWSLETTERS
          </h1>
          <p className="text-sm sm:text-base text-steel-300 max-w-3xl leading-relaxed">
            Stay updated with official quarterly newsletters, facility developments, project milestones, and curated executive updates.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white border-b border-steel-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
          {/* Quarterly Newsletters Archive */}
          <div className="space-y-6">
            <div className="border-l-4 border-brand-orange pl-4">
              <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">QUARTERLY NEWSLETTER ARCHIVE</h2>
              <p className="text-xs text-steel-600">Official company publications delivered each quarter.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {newsletters.map((nl) => (
                <div key={nl.id} className="p-6 bg-steel-50 border border-steel-200 rounded flex flex-col justify-between hover:border-brand-orange shadow-sm transition">
                  <div className="space-y-3">
                    <span className="inline-block bg-brand-orange text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded uppercase">
                      {nl.quarter} {nl.year}
                    </span>
                    <h3 className="text-lg font-bold font-mono text-steel-950">{nl.title}</h3>
                    {nl.highlights && (
                      <p className="text-xs text-steel-600 leading-relaxed">{nl.highlights}</p>
                    )}
                  </div>

                  <div className="pt-6">
                    <a
                      href={nl.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-steel-900 hover:bg-brand-orange text-white text-xs font-bold uppercase py-3 px-4 rounded transition"
                    >
                      <Download className="w-4 h-4" />
                      <span>DOWNLOAD NEWSLETTER PDF</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Curated LinkedIn Highlights */}
          <div className="space-y-6">
            <div className="border-l-4 border-brand-orange pl-4">
              <h2 className="text-2xl font-bold font-mono text-steel-950 uppercase">CURATED LINKEDIN HIGHLIGHTS</h2>
              <p className="text-xs text-steel-600">Selected posts and announcements from Al Nawras Steel leadership.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {linkedinPosts.map((post) => (
                <div key={post.id} className="p-6 bg-steel-50 border border-steel-200 rounded space-y-4 hover:border-brand-orange transition">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-bold font-mono text-steel-950">{post.author}</h4>
                      <p className="text-[11px] text-brand-orange font-bold uppercase">{post.position}</p>
                    </div>
                    <span className="text-[10px] font-mono text-steel-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.publishedDate).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-xs text-steel-700 leading-relaxed italic bg-white p-4 rounded border border-steel-200">
                    "{post.postExcerpt}"
                  </p>

                  <a
                    href={post.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange hover:underline pt-1"
                  >
                    <span>Read Full Post on LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lead Form CTA */}
      <section className="py-16 bg-steel-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <LeadForm sourcePage="insights" title="Subscribe to Our Quarterly Newsletter" />
        </div>
      </section>

      <Footer />
    </div>
  );
}
