# Al Nawras Steel ME — Requirement Gap Analysis (`REQUIREMENT_GAP_ANALYSIS.md`)

**Date**: August 2026  
**Status Matrix**: Phase 1 Requirement Gap Analysis  

---

## 1. Requirement Status Matrix

| Requirement | Existing Implementation | Status | Required Changes / Enhancements |
|---|---|---|---|
| **1. Industry Landing Pages** | Dynamic routes at `/industries/[slug]` (Oil & Gas, Marine, Civil Engineering, Industrial, Construction, Energy) driven by Prisma DB. | `COMPLETE` | Enhance admin CMS editor for modular section management (Phase 5). |
| **2. Website UI Revamp** | Obsidian dark industrial theme (`#07080A`), dark charcoal surfaces, Framer Motion scroll reveals, parallax video hero backdrops. | `COMPLETE` | Maintain responsive guidelines across future custom CMS components (Phase 34). |
| **3. Projects + Case Studies System** | Prisma model `CaseStudy` with `category`, `challenge`, `solution`, `outcome`, `imageUrl`, dynamic `/case-studies/[slug]` routes. | `COMPLETE` | Expand model to support client name, location, year, technical specs matrix, documents, and gallery arrays (Phase 7). |
| **4. Quarterly Newsletter CMS** | `Newsletter` model with `quarter`, `year`, `title`, `pdfUrl`, `coverImage`, `highlights`, rendered on `/insights`. | `COMPLETE` | Add direct admin upload and gated download access tracking (Phase 9 & 22). |
| **5. LinkedIn Content Manager** | `LinkedInHighlight` model with `author`, `position`, `postExcerpt`, `postUrl`, `imageUrl`, rendered on `/insights` & Admin at `/admin/insights/linkedin`. | `COMPLETE` | Support category filters and executive author profiles in admin CMS (Phase 10). |
| **6. SEO & Dynamic Sitemap** | Dynamic `sitemap.ts` and `robots.ts` fetching Prisma database slugs, metadata headers on all routes. | `COMPLETE` | Implement admin SEO preview with character count limit warnings and canonical overrides (Phase 27). |
| **7. AEO (Answer Engine Optimization)** | Schema.org `FAQPage` JSON-LD generator (`components/seo/JsonLd.tsx`) linked to Industry and Service models. | `COMPLETE` | Expand AEO structured data to include `Organization`, `Service`, `BreadcrumbList`, and `Article` (Phase 28). |
| **8. LinkedIn Insight Tag Integration** | Client tag component `LinkedInInsightTag.tsx` loaded globally in `app/layout.tsx`. | `COMPLETE` | Connect environment variable `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` for production deployment (Phase 25). |
| **9. GA4 Integration** | Environment placeholder and event helper architecture. | `PARTIAL` | Add administrative toggle and GA4 measurement script injection (Phase 24). |
| **10. Google Search Console (GSC)** | Meta verification support and sitemap pointing. | `COMPLETE` | Generate automated GSC verification meta tag via SiteSettings CMS (Phase 26). |
| **11. Universal Lead Engine** | API route `/api/lead` with server validation, email regex, honeypot spam trap, and `Lead` table persistence. | `COMPLETE` | Connect universal form engine for gated downloads and newsletter signups (Phase 16). |
| **12. Enterprise CRM API Adapter** | `lib/crm/adapter.ts` with `DefaultCRMAdapter` class supporting HTTP bearer auth and error handling. | `COMPLETE` | Expand CRM field mapping configuration in Admin settings (Phase 17 & 18). |
| **13. CRM Async Queue & Retry System** | `lib/crm/queue.ts` executing background sync with status transitions (`PENDING` -> `PROCESSING` -> `SYNCED` / `FAILED`) and `retryCount`. | `COMPLETE` | Add admin CRM retry dashboard and error log inspection interface (Phase 19 & 20). |
| **14. Admin Portal & Authentication** | `/admin` portal with login, password hashing (`bcryptjs`), and session cookies. | `COMPLETE` | Extend RBAC permissions (`SUPER_ADMIN`, `CONTENT_MANAGER`, `LEAD_MANAGER`, `SALES`, `SEO_MANAGER`) and full audit logging (Phase 31 & 32). |
| **15. Media Library System** | Image assets stored in `public/images/`. | `NEEDS REFACTOR` | Build centralized Media Library module with drag-and-drop uploads, WebP optimization, and usage tracking (Phase 8). |

---

## 2. Detailed Gap Analysis & Action Plan

### Gap 1: Media Library Management System (Phase 8)
- **Current State**: Image assets are manually saved in `public/images/`.
- **Target State**: Full Media Library component in Admin panel allowing drag-and-drop uploads, folder structures, alt text editing, WebP conversion, and URL copying without exposing storage secrets.

### Gap 2: Expanded RBAC & Admin Permissions (Phase 31 & 32)
- **Current State**: `User` model supports roles (`SUPER_ADMIN`, `CONTENT_MANAGER`, `LEAD_MANAGER`).
- **Target State**: Enforce fine-grained permission matrices (`content.create`, `leads.read`, `crm.retry`, `seo.manage`, `users.manage`) with server-side authorization middleware across all admin API endpoints.

### Gap 3: CRM Dashboard & Audit Log UI (Phase 19 & 20)
- **Current State**: Async lead queue runs automatically upon submission.
- **Target State**: Dedicated Admin tab for CRM Queue Health displaying `SYNCED`, `PENDING`, and `FAILED` leads with one-click `RETRY SYNC` buttons and raw API error log inspection.

---

## 3. Verification & Compliance Checklist

- [x] All client requirements mapped and evaluated.
- [x] Technical feasibility confirmed against Next.js 14 App Router and Prisma 5 ORM architecture.
- [x] Zero breaking changes introduced to active production routes.
