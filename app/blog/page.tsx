import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, FileText } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { getBlogPosts } from '@/lib/content';

export const revalidate = 60;

export const metadata = {
  title: 'Blog & Technical Articles',
  description:
    'Engineering insights, steel fabrication standards, and industry updates from Al Nawras Steel Middle East FZC in Sharjah, UAE.',
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title="BLOG & TECHNICAL ARTICLES"
        eyebrow="ENGINEERING INSIGHTS & UPDATES"
        description="Published articles on structural steel fabrication, PSL 1 rig substructures, SA 2.5 surface preparation, and industrial manufacturing."
        badgeText="BLOG ARTICLES"
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        primaryCtaText="REQUEST A QUOTE"
        primaryCtaHref="/request-a-quote"
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <SectionHeader
            index="BLOG"
            eyebrow="PUBLISHED ARTICLES"
            title="LATEST FROM OUR ENGINEERING"
            titleAccent="DESK"
          />

          {posts.length === 0 ? (
            <div className="p-10 bg-industrial-dark border border-industrial-border rounded-lg text-center space-y-2 font-mono">
              <FileText className="w-8 h-8 text-industrial-red-bright mx-auto" />
              <h3 className="text-base font-bold text-white uppercase">
                No blog articles published yet
              </h3>
              <p className="text-xs text-industrial-muted max-w-md mx-auto font-sans">
                Articles published from the Admin Portal will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-industrial-dark border border-industrial-border hover:border-industrial-red/60 rounded-lg p-6 flex flex-col justify-between space-y-4 transition-all"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-industrial-muted">
                      <span className="text-industrial-red-bright uppercase font-bold">{post.category}</span>
                      <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                    </div>
                    <h3 className="text-lg font-bold font-mono text-white group-hover:text-industrial-red-bright uppercase transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-industrial-muted line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-industrial-border flex items-center justify-between text-xs font-mono text-industrial-red-bright">
                    <span>READ ARTICLE</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>

      <Footer />
    </div>
  );
}
