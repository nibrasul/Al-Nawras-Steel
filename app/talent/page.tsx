import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Linkedin } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import LinkedInCard from '@/components/ui/LinkedInCard';
import { getLinkedInHighlights } from '@/lib/content';

export const revalidate = 60;

export const metadata = {
  title: 'LinkedIn Talent & Team',
  description:
    'Meet the engineering leadership, fabrication specialists, and corporate updates from Al Nawras Steel Middle East FZC on LinkedIn.',
};

export default async function TalentPage() {
  const linkedinPosts = await getLinkedInHighlights();

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title="LINKEDIN TALENT & TEAM"
        eyebrow="PEOPLE, LEADERSHIP & CULTURE"
        description="Updates, milestones, and technical perspectives shared by Al Nawras Steel Middle East FZC leadership and fabrication professionals."
        badgeText="TALENT HUB"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="EXPLORE CAREERS"
        primaryCtaHref="/careers"
        secondaryCtaText="REQUEST A QUOTE"
        secondaryCtaHref="/request-a-quote"
        breadcrumbs={[{ label: 'LinkedIn Talent' }]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="LINKEDIN"
            eyebrow="EXECUTIVE & TEAM HIGHLIGHTS"
            title="FROM OUR TEAM ON"
            titleAccent="LINKEDIN"
            description="Selected leadership and team updates curated via the Al Nawras Steel LinkedIn CMS."
          />

          {linkedinPosts.length > 0 ? (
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
          ) : (
            <div className="p-8 bg-industrial-dark border border-industrial-border rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-industrial-red-bright font-bold">
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn Highlights</span>
                </div>
                <h3 className="text-lg font-bold font-mono text-white uppercase">
                  Team &amp; Leadership Updates
                </h3>
                <p className="text-xs sm:text-sm text-industrial-muted max-w-xl">
                  Curated LinkedIn posts from our engineering and management team will appear here once published from the Admin Portal.
                </p>
              </div>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 bg-industrial-red hover:bg-industrial-red-hover text-white px-5 py-3 rounded text-xs font-mono font-bold uppercase shrink-0 transition-colors"
              >
                <span>VIEW OPEN DISCIPLINES</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </Container>
      </section>

      <Footer />
    </div>
  );
}
