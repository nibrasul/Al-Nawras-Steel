# Al Nawras Steel ME — SEO & AEO Architecture Specification (`SEO_AEO_ARCHITECTURE.md`)

**Date**: August 2026  
**Standards**: Google Search Essentials, Open Graph Protocol, Schema.org  

---

## 1. Technical SEO Foundation

### Dynamic Sitemap (`app/sitemap.ts`)
Generates an XML sitemap at `/sitemap.xml` by querying Prisma database collections:
- Main Pages: `/`, `/about`, `/contact`, `/request-a-quote`, `/industries`, `/services`, `/case-studies`, `/products`, `/insights`.
- Dynamic Industry Pages: `/industries/[slug]` (6 sectors).
- Dynamic Service Pages: `/services/[slug]` (12 verified services).
- Dynamic Case Study Pages: `/case-studies/[slug]`.
- Dynamic Product Pages: `/products/[slug]`.

### Robots Configuration (`app/robots.ts`)
Provides search engine crawler rules:
- `User-agent: *` -> `Allow: /`, `Disallow: /admin/`, `Disallow: /api/`.
- Sitemap pointer: `https://www.alnawrassteel.com/sitemap.xml`.

---

## 2. AEO (Answer Engine Optimization) & JSON-LD Schemas

Answer Engine Optimization (AEO) prepares content for AI search agents (Perplexity, ChatGPT Search, Gemini, Google SGE) by providing structured FAQs and schema definitions.

### Implemented Schemas (`components/seo/JsonLd.tsx`)

1. **`Organization` Schema**:
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Al Nawras Steel Middle East FZC",
  "url": "https://www.alnawrassteel.com",
  "logo": "https://www.alnawrassteel.com/images/logo.png",
  "foundingDate": "1986",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Plot 1L-28,29, Hamriyah Free Zone",
    "addressLocality": "Sharjah",
    "addressCountry": "UAE"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+971-6-527-7885",
    "contactType": "sales"
  }
}
```

2. **`FAQPage` Schema**:
Injects sector-specific questions and verified engineering answers into `/industries/[slug]` and `/services/[slug]` routes.

3. **`BreadcrumbList` & `Service` Schemas**:
Provides search engine breadcrumbs and explicit technical service metadata.
