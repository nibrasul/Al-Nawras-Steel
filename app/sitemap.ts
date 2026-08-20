import { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alnawrassteel.me';

  const services = await prisma.service.findMany({ select: { slug: true } });
  const industries = await prisma.industry.findMany({ select: { slug: true } });
  const products = await prisma.product.findMany({ select: { slug: true } });
  const caseStudies = await prisma.caseStudy.findMany({ select: { slug: true } });

  const routes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/industries`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/products`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/case-studies`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/insights`, lastModified: new Date(), priority: 0.7 },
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

  return routes;
}
