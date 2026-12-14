import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import ArticleCard from '@/components/ui/ArticleCard';
import LinkedInCard from '@/components/ui/LinkedInCard';
import QuoteForm from '@/components/forms/QuoteForm';
import { getNewsletters, getLinkedInHighlights } from '@/lib/content';

export const metadata = {
  title: 'Insights & Quarterly Newsletters',
  description: 'Access quarterly industrial steel newsletters, company news, and curated LinkedIn highlights from Al Nawras Steel ME leadership.',
};

export default async function InsightsPage() {
  const [newsletters, linkedinPosts] = await Promise.all([
    getNewsletters(),
    getLinkedInHighlights(),
  ]);

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title="INSIGHTS & QUARTERLY NEWSLETTERS"
        eyebrow="KNOWLEDGE HUB & PUBLICATIONS"
        description="Stay updated with official quarterly newsletters, facility developments, project milestones, and curated executive updates."
        badgeText="INSIGHTS HUB"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: 'QUARTERLY', label: 'PDF Reports' },
          { value: 'LINKEDIN', label: 'Executive Sync' },
          { value: 'Sharjah, UAE', label: 'Plant News' },
        ]}
        breadcrumbs={[{ label: 'Insights' }]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="NEWSLETTER"
            eyebrow="QUARTERLY PUBLICATIONS"
            title="OFFICIAL COMPANY"
            titleAccent="NEWSLETTERS"
            description="Download official quarterly industrial publications delivered by our Sharjah management."
            theme="dark"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-20">
            {newsletters.map((nl) => (
              <ArticleCard
                key={nl.id}
                quarter={nl.quarter}
                year={nl.year}
                title={nl.title}
                pdfUrl={nl.pdfUrl}
                highlights={nl.highlights}
              />
            ))}
          </div>

          <SectionHeader
            index="LINKEDIN"
            eyebrow="EXECUTIVE UPDATES"
            title="CURATED LINKEDIN"
            titleAccent="HIGHLIGHTS"
            description="Selected announcements and project insights shared directly by Al Nawras Steel leadership."
            theme="dark"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {linkedinPosts.map((post) => (
              <LinkedInCard
                key={post.id}
                author={post.author}
                position={post.position}
                postExcerpt={post.postExcerpt}
                publishedDate={post.publishedDate}
                postUrl={post.postUrl || 'https://www.linkedin.com/company/al-nawras-steel'}
                imageUrl={post.imageUrl ?? undefined}
                category={post.category ?? undefined}
                featured={post.featured}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Lead Form CTA */}
      <section className="py-20 bg-industrial-dark border-b border-industrial-border">
        <Container size="md">
          <QuoteForm
            sourcePage="insights"
            title="SUBSCRIBE & INQUIRE WITH OUR TEAM"
            subtitle="Submit your details to receive quarterly updates or request a custom quotation."
          />
        </Container>
      </section>

      <Footer />
    </div>
  );
}

