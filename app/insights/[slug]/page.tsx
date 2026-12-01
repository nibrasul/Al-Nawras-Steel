import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import Container from '@/components/ui/Container';
import QuoteForm from '@/components/forms/QuoteForm';
import { getBlogPostBySlug } from '@/lib/content';
import { ArrowLeft } from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: `${post.title} | Insights | Al Nawras Steel ME`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post || !post.published) notFound();

  return (
    <div className="min-h-screen bg-white text-graphite-900 font-sans">
      <Header />

      <PageHero
        theme="light"
        badgeText={post.category}
        eyebrow={`${post.authorName} • ${new Date(post.publishedAt).toLocaleDateString()}`}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: 'Insights', href: '/insights' },
          { label: post.title },
        ]}
      />

      <section className="py-20 sm:py-24 bg-white">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <article className="lg:col-span-7 space-y-6">
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-graphite-500 hover:text-graphite-900"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Insights</span>
              </Link>

              <div className="pt-4 border-t border-canvas-border text-base text-graphite-700 leading-relaxed whitespace-pre-line">
                {post.content}
              </div>
            </article>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <QuoteForm
                sourcePage={`blog_${post.slug}`}
                title="Enquire With Our Engineering Team"
                subtitle="Discuss fabrication requirements related to this topic."
              />
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
