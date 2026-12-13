import { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';
import { getServices, getIndustries, getCaseStudies, getBlogPosts } from '@/lib/content';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alnawrassteel.me';

  const [services, industries, caseStudies, blogPosts] = await Promise.all([
    getServices(),
    getIndustries(true),
    getCaseStudies(),
    getBlogPosts(),
  ]);

  let products: { slug: string }[] = [];
  try {
    products = await prisma.product.findMany({ select: { slug: true } });
  } catch {
    products = [];
  }

  const routes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/industries`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/case-studies`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/talent`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/careers`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/request-a-quote`, lastModified: new Date(), priority: 0.9 },
  ];

  services.forEach((s) => {
    routes.push({ url: `${baseUrl}/services/${s.slug}`, lastModified: new Date(), priority: 0.8 });
  });

  industries.forEach((ind) => {
    routes.push({ url: `${baseUrl}/industries/${ind.slug}`, lastModified: new Date(), priority: 0.8 });
  });

  products.forEach((p) => {
    routes.push({ url: `${baseUrl}/products/${p.slug}`, lastModified: new Date(), priority: 0.7 });
  });

  caseStudies.forEach((cs) => {
    routes.push({ url: `${baseUrl}/case-studies/${cs.slug}`, lastModified: new Date(), priority: 0.7 });
  });

  blogPosts.forEach((post) => {
    routes.push({ url: `${baseUrl}/blog/${post.slug}`, lastModified: new Date(), priority: 0.7 });
  });

  return routes;
}
