import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import ArticleCard from '@/components/ui/ArticleCard';
import LinkedInCard from '@/components/ui/LinkedInCard';
import QuoteForm from '@/components/forms/QuoteForm';
import { getNewsletters, getLinkedInHighlights, getBlogPosts } from '@/lib/content';

export const revalidate = 60;

export const metadata = {
  title: 'Insights, Blog & Quarterly Newsletters | Al Nawras Steel ME',
  description:
    'Access technical blog articles, quarterly industrial steel newsletters, and curated LinkedIn highlights from Al Nawras Steel ME leadership.',
};

export default async function InsightsPage() {
  const [blogPosts, newsletters, linkedinPosts] = await Promise.all([
    getBlogPosts(),
    getNewsletters(),
    getLinkedInHighlights(),
  ]);

  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <Header />

      <PageHero
        theme="light"
        badgeText="Publications"
        eyebrow="Knowledge Hub & Corporate Bulletins"
        title="Insights & quarterly newsletters"
        description="Official quarterly engineering bulletins, facility updates, and curated executive highlights from Al Nawras Steel Middle East FZC."
        primaryCtaText="Request a Quote"
        primaryCtaHref="/request-a-quote"
        stats={[
          { value: 'Quarterly', label: 'PDF Bulletins' },
          { value: 'LinkedIn', label: 'Manual Highlights' },
          { value: 'Sharjah, UAE', label: 'Plant Updates' },
        ]}
        breadcrumbs={[{ label: 'Insights' }]}
      />

      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          {blogPosts.length > 0 && (
            <div className="mb-20">
              <SectionHeader
                index="01"
                eyebrow="Engineering & Industry Blog"
                title="Technical articles & updates"
                description="Published insights from our engineering and commercial teams."
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/insights/${post.slug}`}
                    className="group bg-white border border-canvas-border hover:border-graphite-900 p-6 flex flex-col justify-between space-y-4 transition-colors"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] font-mono text-graphite-400">
                        <span className="text-accent-red uppercase">{post.category}</span>
                        <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-graphite-900 group-hover:text-accent-red transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-graphite-500 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-canvas-border flex items-center justify-between text-xs font-mono text-graphite-700 group-hover:text-accent-red">
                      <span>Read Article</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <SectionHeader
            index={blogPosts.length > 0 ? '02' : '01'}
            eyebrow="Quarterly Publications"
            title="Official company newsletters"
            description="Download quarterly industrial publications prepared by our Sharjah management."
          />

          {newsletters.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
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
          ) : (
            <div className="mb-20 p-8 bg-canvas-warm border border-canvas-border text-sm text-graphite-500">
              <div className="font-semibold text-graphite-900 mb-1">
                Quarterly Newsletters Pending Publication
              </div>
              Approved quarterly engineering newsletters will appear here once uploaded via the Insights CMS.
            </div>
          )}

          <SectionHeader
            index="02"
            eyebrow="Executive Updates"
            title="Curated LinkedIn highlights"
            description="Selected announcements and project updates shared by Al Nawras Steel leadership."
          />

          {linkedinPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
          ) : (
            <div className="p-8 bg-canvas-warm border border-canvas-border text-sm text-graphite-500">
              <div className="font-semibold text-graphite-900 mb-1">
                LinkedIn Highlights Pending Publication
              </div>
              Curated executive and team LinkedIn posts will appear here once published through the manual LinkedIn CMS.
            </div>
          )}
        </Container>
      </section>

      <section className="py-20 sm:py-24 bg-canvas-warm">
        <Container size="md">
          <QuoteForm
            sourcePage="insights"
            title="Subscribe & Enquire With Our Team"
            subtitle="Submit your details to connect with our Sharjah commercial department."
          />
        </Container>
      </section>

      <Footer />
    </div>
  );
}
