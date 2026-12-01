# Milestone 2 Deliverable B — UI/UX Design System & Component Specification

**Project**: Al Nawras Steel Middle East FZC — Website Revamp (`ANS-WEB-2026`)  
**Milestone**: M2 — Design Wireframes, UI/UX Structure & Finalized Copywriting (`IN PROGRESS / ACTIVE`)  
**Status**: `DRAFTED — READY FOR CLIENT/MANAGEMENT REVIEW`

---

## 1. Brand & Visual Identity Direction

**Aesthetic**: **Premium Enterprise Industrial Corporate** — combining high-contrast obsidian dark sections (`#07080A`, `#0E1017`) for engineering authority with crisp light surfaces (`#FFFFFF`, `#F8FAFC`) for scannability, anchored by Al Nawras Red (`#DC2626`) for primary conversion actions and technical accents.

---

## 2. Color Tokens (Aligned with `tailwind.config.js` & `app/globals.css`)

### 2.1 Industrial Dark Palette
| Token | Hex | Usage |
|---|---|---|
| `industrial.black` | `#07080A` | Primary dark background, hero base, footer |
| `industrial.dark` | `#0E1017` | Secondary dark sections, dark cards |
| `industrial.surface` | `#141722` | Elevated panels, form containers |
| `industrial.card` | `#191D2B` | Interactive dark cards |
| `industrial.elevated` | `#1F2436` | Hover states, active tabs |
| `industrial.border` | `#252B3E` | Subtle structural borders, grid lines |
| `industrial.border-light` | `#2F364E` | Highlighted card borders |
| `industrial.text` | `#FAFAFA` | Primary text on dark surfaces |
| `industrial.muted` | `#9CA3AF` | Secondary/body text on dark surfaces |
| `industrial.subtle` | `#6B7280` | Captions, muted metadata |

### 2.2 Light Surface & Steel Neutrals
| Token | Hex | Usage |
|---|---|---|
| White Surface | `#FFFFFF` | Main navbar, stats bar, light editorial sections |
| `steel.50` | `#F8FAFC` | Alternating light section backgrounds (`Industries We Serve`) |
| `steel.200` | `#E2E8F0` | Light surface dividers & card borders |
| `steel.700`–`900` | `#334155`–`#0F172A` | High-contrast body & heading text on light surfaces |

### 2.3 Brand & Action Accents
| Token | Hex | Usage |
|---|---|---|
| `industrial.red` / `brand.red` | `#DC2626` | Primary CTA buttons, brand mark, section accent bars, focus rings |
| `industrial.red-bright` | `#EF4444` | Eyebrow labels, icons, text accents on dark backgrounds |
| `industrial.red-hover` | `#B91C1C` | Primary CTA hover state |
| `industrial.red-dark` | `#991B1B` | Active/pressed CTA state |

---

## 3. Typography System

- **Primary Sans (`font-sans`)**: `Inter`, `system-ui`, `-apple-system`, `sans-serif` — body copy, descriptions, form labels, long-form engineering narratives.
- **Technical Mono (`font-mono`)**: `JetBrains Mono`, `Space Mono`, `monospace` — uppercase section headers, hero display titles, stat counters, badges (`[EST. 1986]`), navigation links, technical specs.
- **Type Scale**:
  - Hero `H1`: `text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight font-mono leading-none`
  - Section `H2`: `text-2xl sm:text-3xl font-bold uppercase font-mono`
  - Subsection `H3`: `text-xl font-bold uppercase font-mono` with `border-l-2 border-industrial-red pl-4`
  - Eyebrow / Badge: `text-xs font-mono font-bold uppercase tracking-widest`
  - Body Copy: `text-sm sm:text-base leading-relaxed font-sans`

---

## 4. Spacing, Layout & Grid System

- **Container (`components/ui/Container.tsx`)**: Centered max-width container (`max-w-7xl` for `lg` sections) with responsive horizontal padding (`px-4 sm:px-6 lg:px-8`).
- **Section Vertical Rhythm**: `py-16 sm:py-20 lg:py-28` with `border-b` structural dividers (`border-gray-200` on light, `border-industrial-border` on dark).
- **Detail Page Split**: `grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16` (`lg:col-span-7` content + `lg:col-span-5` sticky conversion/metadata sidebar).
- **Grid Pattern Overlay**: `.bg-grid-pattern` (`40px × 40px` subtle engineering blueprint grid) for technical sections.

---

## 5. Reusable UI Component Inventory (`components/`)

| Component | Path | Purpose & Variants |
|---|---|---|
| `Header` | `components/layout/Header.tsx` | Sticky top utility bar + main white navbar + desktop dropdowns + mobile `Drawer` |
| `Footer` | `components/layout/Footer.tsx` | Pre-footer `CTASection` + 4-col corporate directory + ISO badges + scroll-to-top |
| `PageHero` | `components/ui/PageHero.tsx` | Inner-page hero with optional video backdrop, breadcrumbs, eyebrow, stats strip, dual CTAs |
| `Button` | `components/ui/Button.tsx` | `primary` (`#DC2626`), `secondary` (outlined), `ghost`; `sm` / `md` / `lg`; optional trailing arrow |
| `Badge` | `components/ui/Badge.tsx` | `mono` technical tags (`[EST. 1986]`, `[TECHNICAL OVERVIEW]`), sector & ISO pills |
| `SectionHeader` | `components/ui/SectionHeader.tsx` | Eyebrow + accent bar + `H2` + optional "View All" link |
| `IndustryCard` | `components/ui/IndustryCard.tsx` | Sector index (`01`–`05`), title, summary, capability tags, hover border elevation |
| `CapabilityCard` | `components/ui/CapabilityCard.tsx` | Dark obsidian icon card for core fabrication capabilities |
| `ProjectCard` | `components/ui/ProjectCard.tsx` | Case study card with image, category tag, summary, and detail link |
| `ProductCard` | `components/ui/ProductCard.tsx` | Non-e-commerce B2B equipment card with spec preview & RFQ link |
| `CertificationCard` | `components/ui/CertificationCard.tsx` | ISO 9001 / 14001 / 45001 compliance card |
| `LinkedInCard` | `components/ui/LinkedInCard.tsx` | Executive/staff LinkedIn post excerpt with author, role, date, external link |
| `ArticleCard` | `components/ui/ArticleCard.tsx` | Newsletter / Insights card with quarter badge & PDF download trigger |
| `QuoteForm` & `LeadForm` | `components/forms/` | Universal form engine with validation, honeypot spam trap, UTM capture, `/api/lead` submission |
| `Motion` | `components/ui/Motion.tsx` | `FadeIn`, `StaggerContainer`, `StaggerItem`, `ParallaxBox` (Framer Motion) |
| `Modal` & `Drawer` | `components/ui/` | Accessible overlay dialogs and mobile navigation drawer |
| `Breadcrumbs` | `components/ui/Breadcrumbs.tsx` | Hierarchical navigation trail paired with `BreadcrumbList` JSON-LD |
| `LoadingState` & `EmptyState` | `components/ui/` | Consistent skeleton/spinner and empty filter states |

---

## 6. Responsive & Accessibility Standards

- **Breakpoints**: Mobile (`375px–639px`), Tablet (`640px–1023px`), Desktop (`1024px–1279px`), Wide Desktop (`1280px+`).
- **Focus Visibility**: Global `*:focus-visible` `2px solid #DC2626` with `2px` offset (`app/globals.css`).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables animations and smooth scrolling for motion-sensitive users.
- **Contrast**: White (`#FAFAFA`) / light gray (`#D1D5DB`) on `#07080A`–`#141722` dark surfaces; `#0F172A` / `#334155` on `#FFFFFF` / `#F8FAFC` light surfaces (WCAG AA compliant).
- **Keyboard & Semantic HTML**: Single `<h1>` per page, logical `<h2>`/`<h3>` hierarchy, `nav`/`main`/`footer`/`section` landmarks, descriptive `alt` attributes on all imagery.
