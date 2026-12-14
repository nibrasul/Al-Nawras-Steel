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
    <div className="min-h-screen bg-white text-[#1D2330] font-sans">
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

      <section className="py-16 sm:py-24 bg-white border-b border-[#E4E6EA]">
        <Container size="lg">
          <SectionHeader
            eyebrow="PUBLISHED ARTICLES"
            title="LATEST FROM OUR ENGINEERING"
            titleAccent="DESK"
            theme="light"
          />

          {posts.length === 0 ? (
            <div className="p-10 bg-[#F5F7FA] border border-[#B9C2D3]/60 rounded-sm text-center space-y-2">
              <FileText className="w-8 h-8 text-[#C8202F] mx-auto" />
              <h3 className="text-base font-extrabold font-display text-[#001F5B] uppercase">
                No blog articles published yet
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] max-w-md mx-auto font-sans">
                Articles published from the Admin Portal will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-white border border-[#B9C2D3]/70 hover:border-[#001F5B] rounded-sm p-6 flex flex-col justify-between space-y-4 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B]">
                      <span className="text-[#C8202F] uppercase font-bold">{post.category}</span>
                      <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                    </div>
                    <h3 className="text-lg font-extrabold font-display text-[#001F5B] group-hover:text-[#C8202F] uppercase transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] line-clamp-3 leading-relaxed font-sans">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E4E6EA] flex items-center justify-between text-xs font-display font-bold text-[#001F5B] group-hover:text-[#C8202F] uppercase tracking-wider">
                    <span>Read Article</span>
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
