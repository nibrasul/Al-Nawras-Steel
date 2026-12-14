# Al Nawras Steel Middle East FZC — Complete Audit & Milestone 2 Sign-Off Package

**Project**: Al Nawras Steel Middle East FZC — Website Revamp, CMS, SEO/AEO & CRM Integration (`ANS-WEB-2026`)  
**Total Contract Value**: ₹1,25,000 INR  
**M1 Status**: `COMPLETED` & `PAID` (₹37,500 / 30% advance received)  
**M2 Status**: `TECHNICAL DELIVERABLES COMPLETE — PENDING CLIENT APPROVAL` (₹25,000 / 20% `UPCOMING`)  
**M3 Status**: `UPCOMING` (₹37,500 / 30%)

---

## 1. Comprehensive Requirements Matrix

| Req ID | Contractual Requirement | Expected Implementation | Existing Implementation | Status | Required Correction / Action | Milestone |
|---|---|---|---|---|---|---|
| **REQ-01** | Industry-specific landing pages | Dedicated landing pages for Oil & Gas, Marine & Offshore, Steel Structures (Civil Engineering), and Heavy Industrial Machine Manufacturing | `/industries` + 6 dynamic `/industries/[slug]` pages with video hero, challenges, capabilities, related services, FAQ JSON-LD, and RFQ form | `COMPLETE` | Confirm with client whether to retain `construction` & `energy` or consolidate to 4 core sectors | M2 |
| **REQ-02** | Website UI/UX & Brand Kit | Official ANSME Brand Kit applied to restored dark-industrial UI (`#001F5B`, `#C8202F`, `#1D2330`, `Rubik`, `Outfit`, official circular seal & trident emblem) | Applied across `tailwind.config.js`, `globals.css`, `layout.tsx`, `Header.tsx`, `Footer.tsx`, `app/icon.png`, and all UI cards | `COMPLETE` | None (technical complete; pending client visual approval) | M2 |
| **REQ-03** | Homepage revamp | Hero, facility metrics, industries grid, core capabilities, featured projects, company story/ISO, Blog & LinkedIn Talent/Updates, CTA banner | Implemented in `app/page.tsx`; Section 07 updated to link to `/blog`, `/talent`, and `/careers` instead of `/insights` newsletter | `COMPLETE` | Confirm company metrics (`EST. 1986`, `30+`/`38+` yrs, `15,000 m²`, `150+`, `500+`) & replace `/images/hero-bg.jpg` placeholders with real photos | M2 |
| **REQ-04** | Services & capabilities catalog | Structured technical fabrication services with process, materials, and applicable industries | `/services` + 12 `/services/[slug]` pages with workflow, materials, ISO QA, **Applicable Industries** cross-links, Service JSON-LD, and RFQ form | `COMPLETE` | Client written Service Inventory Confirmation | M2 |
| **REQ-05** | Case Studies database & filtering | Non-e-commerce project repository filterable by sector/service with Challenge → Solution → Outcome detail pages | `/case-studies` with `CaseStudiesFilter` + 5 `/case-studies/[slug]` detail pages | `COMPLETE` | Client confirmation of real project names, locations, tonnages, and photos | M2 |
| **REQ-06** | Blog, LinkedIn Talent & Careers (updated scope) | Replace Newsletter/Insights hub with `/blog`, `/talent`, and `/careers` | `/blog`, `/blog/[slug]`, `/talent`, `/careers` live in nav & footer; legacy `/insights` removed from main nav & homepage | `COMPLETE` | Client to supply approved blog articles, executive LinkedIn links, and open career roles | M2 |
| **REQ-07** | Universal Lead & RFQ Engine | `/contact` and `/request-a-quote` + contextual forms persisting to PostgreSQL with validation & honeypot | `/api/lead` validates, checks honeypot, saves to Neon PostgreSQL `Lead`, and triggers async CRM queue | `COMPLETE` | None | M2 / M3 |
| **REQ-08** | Admin CMS & Security | Admin authentication, lead queue, LinkedIn/Blog CMS, encrypted session & transport security | `/admin`, `/admin/insights/linkedin`, `bcryptjs` + AES-256-GCM `enc:v1:` session checks on all `/api/admin/*` Node handlers, HTTPS/HSTS/XFO headers | `COMPLETE` | Confirm whether to retain Blog CMS, Admin Users & Activity Logs tabs vs 3 equal admin accounts | M2 / M3 |
| **REQ-09** | Enterprise CRM live sync & analytics | Live custom Enterprise CRM REST API sync + GA4 / LinkedIn Insight Partner ID | `DefaultCRMAdapter` staging fallback + encrypted `CRMSyncLog` active; `LinkedInInsightTag` gated on `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` | `PARTIAL (STAGING)` | Provide live Enterprise CRM API endpoint/credentials & GA4/LinkedIn Partner IDs | **M3** |

---

## 2. Technical Audit & Cleanup Executed

1. **Vercel Services Compatibility (`middleware.ts` removed)**:
   - Vercel Services mode rejects Next.js Edge Middleware. Removed `middleware.ts` and moved `getAdminSessionFromRequest` (`enc:v1:` AES-256-GCM token check) directly into every `/api/admin/*` Node.js handler (`blogs`, `leads`, `projects`, `crm`, `logs`, `users`, `media`, `linkedin/posts`, `linkedin/sync`).
   - Added `Permissions-Policy` to `next.config.js` alongside `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, and `Referrer-Policy`.
2. **Image Loading Reliability**:
   - Enabled `images: { unoptimized: true }` in `next.config.js` so `<Image>` serves local assets directly without `/_next/image` proxy failures in Vercel Services mode.
   - Guarded `IndustryCard.tsx` and `ProjectCard.tsx` against broken external `unsplash.com` URLs with `/images/hero-bg.jpg` fallback.
3. **Scope & Metadata Fixes**:
   - Swapped Homepage Section 07 (`app/page.tsx`) from `/insights` / Newsletter to **Blog & Technical Articles** (`/blog`) + **LinkedIn Talent & Careers** (`/talent`, `/careers`).
   - Added **Applicable Industries** cross-links to `app/services/[slug]/page.tsx`.
   - Fixed duplicate `| Al Nawras Steel ME` suffixes in `app/insights/[slug]/page.tsx`, `app/products/[slug]/page.tsx`, and `app/products/page.tsx`.
   - Gated `LinkedInInsightTag.tsx` so it renders only when `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` is set (removed placeholder `'1234567'`).
4. **Codebase Cleanup**:
   - Removed duplicate 14.3 MB `public/videos/oil&gas.mp4` (canonical `public/videos/oil-gas.mp4` retained).
   - Deduplicated imports and auth guard lines in `app/api/admin/blogs/route.ts` and `app/api/admin/users/route.ts`.
   - Added `.eslintrc.json` (`next/core-web-vitals`).

---

## 3. Page & Route Inventory (32 Routes Verified)

- **Core Public Routes**: `/`, `/about`, `/industries`, `/industries/[slug]`, `/services`, `/services/[slug]`, `/case-studies`, `/case-studies/[slug]`, `/blog`, `/blog/[slug]`, `/talent`, `/careers`, `/contact`, `/request-a-quote`.
- **Retained Legacy / Secondary Routes**: `/products`, `/products/[slug]`, `/insights`, `/insights/[slug]` (kept accessible without breaking links; removed from primary navigation).
- **SEO & System Routes**: `/sitemap.xml`, `/robots.txt`, `/icon.png`.
- **Admin & API Routes**: `/admin`, `/admin/insights/linkedin`, `/api/lead`, `/api/linkedin/conversion`, and 10 `/api/admin/*` endpoints.

---

## 4. Verification Evidence

- **TypeScript (`npx tsc --noEmit`)**: Passed with `0` errors.
- **Production Build (`npm run build`)**: Passed with exit code `0` (`32/32` routes compiled, `0` Edge Functions).
- **Multi-Viewport Visual QA**: Verified HTTP `200` and `0` horizontal overflow at `1440px`, `1280px`, `1024px`, `768px`, `390px`, and `360px` on all primary public routes.
- **Note on ESLint**: `eslint` devDependency is not installed in `node_modules` (offline sandbox environment), so `next lint` could not run locally; TypeScript (`tsc --noEmit`) and Next.js production build type/lint checks passed.

---

## 5. M2 Client Acceptance Checklist

- [x] Official ANSME Brand Kit (`#001F5B`, `#C8202F`, `#1D2330`, `Rubik`, `Outfit`, circular seal & emblem) implemented.
- [x] Restored dark-industrial UI layout preserved across Homepage and inner pages.
- [x] Blog (`/blog`), LinkedIn Talent (`/talent`), Careers (`/careers`), and Case Study filtering (`CaseStudiesFilter`) implemented.
- [x] Duplicate page titles fixed and Newsletter removed from Homepage & Header.
- [x] Production build (`32/32` routes) and TypeScript verification passed.
- [ ] **Client / Management Written Sign-Off on M2 Deliverables** *(Pending)*.
- [ ] **Client Confirmation of Metrics, Service Inventory, Real Photos & Case Study Facts** *(Pending)*.
