import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, FileText } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import QuoteForm from '@/components/forms/QuoteForm';
import { getBlogPosts } from '@/lib/content';

export const revalidate = 60;

export const metadata = {
  title: 'Blog & Technical Articles | Al Nawras Steel ME',
  description:
    'Engineering insights, steel fabrication standards, and industry updates from Al Nawras Steel Middle East FZC in Sharjah, UAE.',
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const leadPost = posts[0] ?? null;
  const remainingPosts = posts.slice(1);

  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <Header />

      <PageHero
        theme="light"
        badgeText="Blog & Articles"
        eyebrow="Engineering Perspectives • Al Nawras Steel ME"
        title="Technical articles & industry insights"
        description="Published articles on structural steel fabrication, PSL 1 rig substructures, SA 2.5 surface preparation, and industrial manufacturing."
        primaryCtaText="Request a Quote"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="Insights & Newsletters"
        secondaryCtaHref="/insights"
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="py-20 sm:py-24 bg-white border-b border-canvas-border">
        <Container size="lg">
          <SectionHeader
            index="01"
            eyebrow="Published Articles"
            title="Latest from our engineering & commercial desk"
          />

          {posts.length === 0 ? (
            <div className="p-10 bg-canvas-warm border border-canvas-border text-center space-y-2">
              <FileText className="w-8 h-8 text-graphite-400 mx-auto" />
              <h3 className="text-base font-semibold text-graphite-900">
                No blog articles published yet
              </h3>
              <p className="text-sm text-graphite-500 max-w-md mx-auto">
                Articles published from the Admin Console (`/admin` → Blog Articles) will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {leadPost && (
                <Link
                  href={`/blog/${leadPost.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 bg-canvas-warm border border-canvas-border hover:border-graphite-900 transition-colors overflow-hidden"
                >
                  <div className="lg:col-span-5 bg-graphite-900 bg-architectural-grid-dark p-8 flex flex-col justify-between min-h-[220px]">
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-accent-red-light">
                      <span>Featured • {leadPost.category}</span>
                      <ArrowUpRight className="w-4 h-4 text-graphite-400 group-hover:text-white" />
                    </div>
                    <div className="text-xs font-mono text-graphite-400 pt-8">
                      {leadPost.authorName} • {new Date(leadPost.publishedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-4 bg-white">
                    <div className="space-y-3">
                      <h3 className="text-2xl font-semibold tracking-tight text-graphite-900 group-hover:text-accent-red transition-colors">
                        {leadPost.title}
                      </h3>
                      <p className="text-sm sm:text-base text-graphite-500 leading-relaxed">
                        {leadPost.excerpt}
                      </p>
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider font-semibold text-graphite-900 group-hover:text-accent-red">
                      Read Full Article →
                    </span>
                  </div>
                </Link>
              )}

              {remainingPosts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {remainingPosts.map((post) => (
                    <Link
                      key={post.id}
                      href={`/blog/${post.slug}`}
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
              )}
            </div>
          )}
        </Container>
      </section>

      <section className="py-20 sm:py-24 bg-canvas-warm">
        <Container size="md">
          <QuoteForm
            sourcePage="blog_index"
            title="Discuss Your Fabrication Requirements"
            subtitle="Connect with our Sharjah engineering and estimation team."
          />
        </Container>
      </section>

      <Footer />
    </div>
  );
}
