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
    title: `${post.title} | Blog`,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({ params }: { params: { slug: string } }) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post || !post.published) notFound();

  return (
    <div className="min-h-screen bg-industrial-black text-gray-100 font-sans selection:bg-industrial-red selection:text-white">
      <Header />

      <PageHero
        title={post.title}
        eyebrow={`${post.authorName} • ${new Date(post.publishedAt).toLocaleDateString()}`}
        description={post.excerpt}
        badgeText={post.category}
        bgImage="/images/hero-bg.jpg"
        showVideo={true}
        breadcrumbs={[
          { label: 'Blog', href: '/blog' },
          { label: post.title },
        ]}
      />

      <section className="py-20 sm:py-28 bg-industrial-black border-b border-industrial-border">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <article className="lg:col-span-7 space-y-6">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-industrial-muted hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>BACK TO BLOG ARTICLES</span>
              </Link>

              <div className="p-6 sm:p-8 bg-industrial-dark border border-industrial-border rounded-lg text-sm sm:text-base text-gray-200 leading-relaxed whitespace-pre-line">
                {post.content}
              </div>
            </article>

            <div className="lg:col-span-5">
              <QuoteForm
                sourcePage={`blog_${post.slug}`}
                title="ENQUIRE WITH OUR TEAM"
                subtitle="Discuss fabrication requirements related to this article."
              />
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
