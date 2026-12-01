# Milestone 2 Deliverable A — Website Information Architecture & Wireframes

**Project**: Al Nawras Steel Middle East FZC — Website Revamp (`ANS-WEB-2026`)  
**Milestone**: M2 — Design Wireframes, UI/UX Structure & Finalized Copywriting (`IN PROGRESS / ACTIVE`)  
**Scope Authority**: Executed Freelance Web Development Agreement & Signed Annexure A  
**Status**: `DRAFTED — READY FOR CLIENT/MANAGEMENT REVIEW`

---

## 1. Complete Website Information Architecture (Sitemap)

All routes align with the existing Next.js 14 App Router architecture (`app/`) and approved revamp scope (no e-commerce checkout/cart; case studies & projects use a structured content database).

### 1.1 Public Pages
1. **Homepage** (`/`) — Brand authority, facility metrics, industries overview, core capabilities, featured case studies, company story/ISO, insights/LinkedIn feed, and quote conversion.
2. **About Us** (`/about`) — Company heritage (Est. 1986), 15,000 m² Hamriyah Free Zone facility, quality/HSE management systems (ISO 9001:2015, ISO 14001:2015, ISO 45001:2018), leadership/team, and capabilities summary.
3. **Industries Directory** (`/industries`) — Overview of target industrial sectors.
4. **Industry Landing Pages** (`/industries/[slug]`) — Dedicated sector pages:
   - Core 4 agreed sectors:
     - `/industries/oil-gas` (Oil & Gas)
     - `/industries/marine` (Marine & Offshore)
     - `/industries/civil-engineering` (Steel Structures / Civil Engineering & Infrastructure)
     - `/industries/industrial` (Heavy Industrial Machine Manufacturing / Industrial Manufacturing)
   - Additional seeded sectors in repo (confirm retention vs consolidation with client):
     - `/industries/construction` (Construction & Commercial)
     - `/industries/energy` (Energy & Power Plants)
5. **Services Directory** (`/services`) — Complete fabrication & engineering capabilities catalog.
6. **Service Detail Pages** (`/services/[slug]`) — 12 technical service pages:
   - `preparation-of-fabrication-drawings`
   - `substructure-mast-manufacturing`
   - `steel-structure-fabrication-erection`
   - `mud-tank-systems`
   - `piping-solutions`
   - `general-fabrication`
   - `cnc-plasma-cutting`
   - `steel-material-supply`
   - `blasting-and-painting`
   - `installation-and-repair`
   - `manpower-support`
   - `labour-supply`
7. **Case Studies Directory** (`/case-studies`) — Searchable/filterable project & case study repository (by industry, category, year).
8. **Case Study Detail Pages** (`/case-studies/[slug]`) — Structured Challenge → Solution → Outcome pages with specs, gallery, and RFQ conversion.
9. **B2B Product Catalogue** (`/products`) & **Product Detail** (`/products/[slug]`) — Non-transactional technical equipment showcase (e.g., Mud Tank System Skid Unit, PSL 1 Substructure Mast Frame) leading to RFQ.
10. **Insights & Newsletters** (`/insights`) — Quarterly newsletter archive (PDF downloads) + CMS-managed LinkedIn staff/corporate highlights.
11. **Contact Sharjah Plant** (`/contact`) — Plant address (Plot 1L-28,29, Hamriyah Free Zone, Sharjah, UAE), phone, email, map/directions, and contact form.
12. **Request a Quote (RFQ)** (`/request-a-quote`) — Dedicated multi-field tender/RFQ submission page connected to `/api/lead` → PostgreSQL → Enterprise CRM queue.

### 1.2 Technical & Admin Routes (Internal / Automated)
- `/sitemap.xml` (`app/sitemap.ts`) — Dynamic XML sitemap.
- `/robots.txt` (`app/robots.ts`) — Search crawler rules.
- `/admin` & `/admin/insights/linkedin` — RBAC-protected internal CMS & Lead/CRM dashboard (out of public navigation).

---

## 2. Global Navigation & Chrome Hierarchy

### 2.1 Desktop (`>= 1280px` / `xl`)
```text
+-----------------------------------------------------------------------------------+
| UTILITY BAR (#0A0D12, 36px)                                                       |
| [Award] ISO 9001:2015 • ISO 14001:2015 • ISO 45001:2018 | EST. 1986               |
|                                        [Phone] +971 6 527 7885 | [Mail] | Sharjah |
+-----------------------------------------------------------------------------------+
| MAIN NAVBAR (#FFFFFF, 80px, sticky top-0 z-40)                                    |
| [AN] AL NAWRAS STEEL   | HOME | ABOUT | INDUSTRIES v | SERVICES v | CASE STUDIES  |
|      MIDDLE EAST FZC   | PRODUCTS | INSIGHTS | CONTACT     [ REQUEST A QUOTE -> ] |
+-----------------------------------------------------------------------------------+
```
- **Mega-Menu / Dropdowns**:
  - `INDUSTRIES`: Lists target sectors with direct links to `/industries/[slug]` + "View All Industries".
  - `SERVICES`: Lists core capabilities with direct links to `/services/[slug]` + "View All 12 Services".
- **Primary Header CTA**: High-contrast `#DC2626` button (`REQUEST A QUOTE`) linking to `/request-a-quote`.

### 2.2 Tablet & Mobile (`< 1280px`)
```text
+-----------------------------------------+
| MAIN NAVBAR (#FFFFFF, 64px, sticky)     |
| [AN] AL NAWRAS STEEL     [RFQ] [ = ]    |
+-----------------------------------------+
```
- Utility bar hidden on `< 640px` (`sm:block`) to preserve above-the-fold hero space.
- Hamburger button opens slide-over `Drawer` containing:
  - Collapsible `Industries` and `Services` accordions
  - Direct links to Home, About, Case Studies, Products, Insights, Contact
  - Sticky bottom `REQUEST A QUOTE` CTA + quick-tap phone/email links.

### 2.3 Global Footer (`components/layout/Footer.tsx`)
1. **Pre-Footer Conversion Banner (`CTASection`)**: High-contrast dark/red callout with `REQUEST A QUOTE` and `CONTACT SHARJAH PLANT` buttons.
2. **4-Column Footer Grid (Desktop) / Stacked (Mobile)**:
   - Col 1: Brand mark, company summary (Est. 1986, 15,000 m² Sharjah plant), ISO 9001/14001/45001 badges.
   - Col 2: Navigation links.
   - Col 3: Core Services & Sectors links.
   - Col 4: Sharjah Plant contact details, operating hours, and back-to-top button.
3. **Bottom Legal Bar**: Copyright, UAE Free Zone entity name, privacy/terms links.

---

## 3. Page-by-Page Wireframes (Desktop & Mobile)

### 3.1 Homepage (`/`)

| Section | Desktop Layout (`12-col`) | Mobile Layout (`1-col`) | Content & Purpose |
|---|---|---|---|
| **01. Hero** | Full-bleed `85vh` dark video/image (`#07090D`), left-aligned `max-w-3xl` copy + dual CTAs | `75vh–85vh` stacked, full-width primary & secondary buttons | `[EST. 1986]` badge, H1 headline, 15,000 m² Sharjah value prop, `REQUEST A QUOTE` + `EXPLORE CAPABILITIES` |
| **02. Stats Bar** | 4-column white bar (`15,000+ m²`, `100+`, `150+`, `500+`) with vertical dividers | 2x2 grid with horizontal dividers | Immediate industrial scale & credibility |
| **03. Industries We Serve** | Light (`#F8FAFC`) section, header + "View All" link, 5-column card grid | 1-col (or 2-col `sm`) stacked `IndustryCard`s | Sector index number (`01`–`05`), title, summary, key capabilities, link to `/industries/[slug]` |
| **04. Core Capabilities** | Dark (`#0B0D12`) section, 6-column icon card grid | 2-column compact icon grid | Engineering, Steel Fabrication, CNC Plasma, Blasting & Painting, Piping, Installation |
| **05. Featured Projects** | Light/White section, 3-column `ProjectCard` grid | 1-column stacked cards | Category badge, title, summary, link to `/case-studies/[slug]` |
| **06. Story & ISO** | 3-column split: Heritage story (Est. 1986), Facility highlight, ISO Certification cards | Stacked vertical blocks | 30+ years heritage, Hamriyah Free Zone plant, ISO 9001/14001/45001 |
| **07. Insights & LinkedIn** | 3-column grid: Quarterly Newsletter card + LinkedIn Staff Highlights | 1-column stacked cards | Direct PDF download & "View on LinkedIn" links |
| **08. Inline Quote / Pre-Footer** | 2-column split: Value prop + embedded `QuoteForm` | Stacked form below heading | Frictionless lead capture directly into `/api/lead` |

---

### 3.2 About Us (`/about`)
- **Desktop**: `PageHero` (with Breadcrumbs + 3 stat pills) → 2-col Company Heritage & 15,000 m² Facility overview → 3-col ISO Certification cards (`CertificationCard`) → Equipment & Capacity highlights → `CTASection`.
- **Mobile**: Single-column vertical flow with collapsible/compact stat strip.

---

### 3.3 Industries Directory (`/industries`) & Industry Landing Page (`/industries/[slug]`)
- **Directory (`/industries`)**: `PageHero` → 3-col desktop / 1-col mobile grid of `IndustryCard`s → `CTASection`.
- **Landing Page (`/industries/[slug]`)**:
  - **Hero (`PageHero`)**: Sector-specific video backdrop (`/videos/oil-gas.mp4`, `/videos/marine.mp4`, `/videos/engiering.mp4`, `/videos/steel.mp4`), 3 key stats, Breadcrumbs, `REQUEST A QUOTE` CTA.
  - **Main Body (`12-col` Desktop / `1-col` Mobile)**:
    - Left (`lg:col-span-7`): Sector Challenges list → Specialized Capabilities checklist → Applicable Services grid → Related Case Studies → Sector AEO FAQ accordion/cards (`FAQPage` JSON-LD).
    - Right (`lg:col-span-5`, sticky on desktop): Embedded `QuoteForm` pre-tagged with the current industry sector.

---

### 3.4 Services Directory (`/services`) & Service Detail (`/services/[slug]`)
- **Directory (`/services`)**: `PageHero` → Categorized or 3-col grid of all 12 services with brief scope and `View Specifications ->` links.
- **Service Detail (`/services/[slug]`)**:
  - `PageHero` with `100% NDT`, `SA 2.5`, `15,000 m²` stat pills + `Service` JSON-LD.
  - **Desktop (`7/5` split)**: Left = Technical Overview, Engineering Workflow (`service.process`), Materials & Technical Specs (`service.materials`), Quality Controls. Right = Sticky `QuoteForm` pre-selected for that service.
  - **Mobile**: Stacked technical blocks followed by `QuoteForm`.

---

### 3.5 Case Studies Directory (`/case-studies`) & Case Study Detail (`/case-studies/[slug]`)
- **Directory (`/case-studies`)**: `PageHero` → Filter bar (Industry / Category / Year) → 3-col desktop / 1-col mobile `ProjectCard` grid.
- **Detail (`/case-studies/[slug]`)**:
  - `PageHero` with project image/video, category badge, breadcrumbs.
  - **Desktop (`7/5` split)**: Left = Engineering Challenge → Fabrication Approach & Solution → Project Outcome & Deliverables (highlighted card) → Photo Gallery (when client assets provided). Right = Project Metadata card (Client, Location, Year, Tonnage/Scope) + `QuoteForm`.
  - **Mobile**: Metadata summary → Challenge/Solution/Outcome → `QuoteForm`.

---

### 3.6 B2B Product Catalogue (`/products`) & Product Detail (`/products/[slug]`)
- **Directory (`/products`)**: `PageHero` → Category filter → 3-col `ProductCard` grid (strictly non-e-commerce; "Request Specification / Quote" action only).
- **Detail (`/products/[slug]`)**: `PageHero` → Technical Specifications key-value table (`product.specifications`) → Related Service link → `QuoteForm`.

---

### 3.7 Insights & Newsletters (`/insights`)
- **Desktop**: `PageHero` → 2-section layout:
  1. **Quarterly Newsletters**: Quarter/Year filter + grid of Newsletter cards (Cover image, Quarter/Year badge, Title, Highlights, `Download PDF` button tracked via analytics).
  2. **From Our Team on LinkedIn**: 3-col grid of `LinkedInCard`s (Author, Position, Date, Excerpt, `View on LinkedIn ->`).
- **Mobile**: Single-column stacked cards with full-width `Download PDF` buttons.

---

### 3.8 Contact (`/contact`) & Request a Quote (`/request-a-quote`)
- **Contact (`/contact`)**: `PageHero` → 2-col split: Left = Sharjah Plant address (`Plot 1L-28,29, Hamriyah Free Zone`), phone, email, ISO badges, Map embed/link; Right = `LeadForm` / `QuoteForm`.
- **Request a Quote (`/request-a-quote`)**: `PageHero` → Centered `max-w-4xl` RFQ engine (`QuoteForm` with First Name, Last Name, Email, Phone, Company, Job Title, Industry Sector, Service Required, Product, Message, hidden honeypot, UTM capture) + SLA/Response expectation sidebar.

---

## 4. Wireframe Review & Sign-Off Checklist (M2 Gate)

- [ ] Client confirms 4 core industry landing pages vs 6 seeded industry pages.
- [ ] Client confirms top-level navbar item count and mega-menu groupings.
- [ ] Client approves desktop & mobile section ordering for Homepage, Industry, Service, and Case Study templates.
