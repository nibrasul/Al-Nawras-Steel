# Milestone 2 Deliverable C — Website Copywriting & Missing-Input Audit

**Project**: Al Nawras Steel Middle East FZC — Website Revamp (`ANS-WEB-2026`)  
**Milestone**: M2 — Design Wireframes, UI/UX Structure & Finalized Copywriting (`IN PROGRESS / ACTIVE`)  
**Fact-Checking Rule**: All copy below uses only verified facts currently in the repository (`app/`, `scripts/seed.mjs`, `QUOTATION_AND_PROPOSAL.md`). Missing company facts, technical figures, images, or approvals are explicitly marked `[PENDING CLIENT INPUT / APPROVAL]` and are **not** invented.

---

## 1. Global SEO Metadata & Page Titles

| Page | Route | SEO Page Title (`<title>`) | Meta Description |
|---|---|---|---|
| **Home** | `/` | `Al Nawras Steel ME \| Industrial Steel Fabrication Sharjah UAE` | `ISO 9001, ISO 14001, ISO 45001 certified steel fabrication company operating since 1986 in Sharjah, UAE with 15,000 sqm plant serving Oil & Gas, Marine, and Civil Engineering.` |
| **About Us** | `/about` | `About Al Nawras Steel ME \| 15,000 m² Sharjah Fabrication Plant` | `Established in 1986 in Hamriyah Free Zone, Sharjah, Al Nawras Steel Middle East FZC delivers ISO-certified heavy steel fabrication across the UAE and Middle East.` |
| **Industries** | `/industries` | `Industries We Serve \| Al Nawras Steel ME` | `Sector-specific steel fabrication for Oil & Gas, Marine & Offshore, Steel Structures, and Heavy Industrial Manufacturing in Sharjah, UAE.` |
| **Services** | `/services` | `Fabrication Services & Capabilities \| Al Nawras Steel ME` | `Comprehensive heavy steel fabrication, PSL 1 substructure masts, mud tank systems, piping solutions, CNC plasma cutting, and SA 2.5 blasting & painting.` |
| **Case Studies** | `/case-studies` | `Project Case Studies \| Al Nawras Steel ME` | `Explore completed industrial steel fabrication projects, rig substructures, mud tank systems, and high-pressure pipe spools delivered from our Sharjah facility.` |
| **Products** | `/products` | `B2B Equipment & Product Catalogue \| Al Nawras Steel ME` | `Technical specifications for oilfield mud tank skid units and PSL 1 substructure mast frames engineered in Sharjah, UAE.` |
| **Insights** | `/insights` | `Quarterly Newsletters & LinkedIn Insights \| Al Nawras Steel ME` | `Corporate updates, quarterly engineering newsletters, and leadership insights from Al Nawras Steel Middle East FZC.` |
| **Contact** | `/contact` | `Contact Sharjah Plant \| Al Nawras Steel ME` | `Reach Al Nawras Steel Middle East FZC at Plot 1L-28,29, Hamriyah Free Zone, Sharjah, UAE or +971 6 527 7885.` |
| **Request a Quote** | `/request-a-quote` | `Request a Quote (RFQ) \| Al Nawras Steel ME` | `Submit your fabrication drawings, technical specifications, and tender inquiries directly to Al Nawras Steel ME engineering estimators.` |

---

## 2. Homepage (`/`) Copy Structure

- **Eyebrow / Badge**: `[EST. 1986]` • `30+ YEARS OF ENGINEERING EXCELLENCE IN UAE` *(Note: harmonize "30+" vs "38+" with client)*
- **H1**: `ENGINEERED FOR STRENGTH. BUILT FOR INDUSTRY.`
- **Hero Lead**: `Advanced steel fabrication and engineering solutions for Oil & Gas, Marine, Industrial, and Infrastructure projects operating out of our 15,000 m² Sharjah facility in Hamriyah Free Zone.`
- **Primary CTA**: `REQUEST A QUOTE` → `/request-a-quote`
- **Secondary CTA**: `EXPLORE CAPABILITIES` → `/services`
- **Stats Bar**:
  - `15,000+ m²` — `TOTAL FACILITY AREA`
  - `100+` — `MACHINES & EQUIPMENT` *(Pending client confirmation of exact count)*
  - `150+` — `SKILLED PROFESSIONALS` *(Pending client confirmation of exact headcount)*
  - `500+` — `SUCCESSFUL PROJECTS` *(Pending client confirmation of exact project count)*
- **Section Headings**:
  - `INDUSTRIES WE SERVE` (`VIEW ALL INDUSTRIES →`)
  - `OUR CORE CAPABILITIES` (`VIEW ALL CAPABILITIES →`)
  - `FEATURED PROJECTS` (`VIEW ALL CASE STUDIES →`)
  - `COMPANY STORY & FACILITY`
  - `INSIGHTS & CORPORATE FEED`

---

## 3. Industry Landing Pages Copy & SEO (`app/industries/[slug]`)

### 3.1 Oil & Gas (`/industries/oil-gas`)
- **Title**: `Oil & Gas`
- **SEO Title**: `Steel Fabrication Solutions for Oil & Gas | Al Nawras Steel ME`
- **Meta Desc**: `ISO-certified steel fabrication for oil & gas infrastructure, mud tank systems, PSL 1 substructure masts, skids, and piping solutions in Sharjah & UAE.`
- **Hero Text**: `Heavy-Duty Steel Solutions Engineered for Onshore and Offshore Rig Operations`
- **Key Capabilities**: Manufacturing of PSL 1 Substructure Masts; Fabrication & Assembly of Mud Tank Systems; High-Pressure Piping Solutions (Carbon, Stainless, Alloy Steels); In-house Blasting and Coating for Marine & Offshore Durability.

### 3.2 Marine & Offshore (`/industries/marine`)
- **Title**: `Marine & Offshore`
- **SEO Title**: `Marine & Offshore Steel Fabrication Services | Al Nawras Steel ME`
- **Meta Desc**: `High-durability structural steel fabrication, spool fabrication, and surface treatment for marine and maritime operations in the UAE and Europe.`
- **Hero Text**: `Precision Marine Structural Steelwork with In-House Blasting & Painting Superior Protection`
- **Key Capabilities**: Structural Frame & Skid Fabrication; In-House Surface Preparation (Blasting & Painting); Stainless & Alloy Material Fabrication.

### 3.3 Steel Structures / Civil Engineering (`/industries/civil-engineering`)
- **Title**: `Civil Engineering & Infrastructure` *(Proposal Sector: Steel Structures)*
- **SEO Title**: `Civil Structural Steel Fabrication & Erection | Al Nawras Steel ME`
- **Meta Desc**: `Expert structural steel fabrication and erection for industrial plants, commercial civil engineering projects, and infrastructure across the Middle East.`
- **Hero Text**: `Structural Steel Engineering Built on 30+ Years of Reliability and Quality`
- **Key Capabilities**: Preparation of Detailed Fabrication Drawings; Steel Structure Fabrication & Onsite Erection; CNC Plasma Cutting & General Machining.

### 3.4 Heavy Industrial Machine Manufacturing (`/industries/industrial`)
- **Title**: `Industrial Manufacturing` *(Proposal Sector: Heavy Industrial Machine Manufacturing)*
- **SEO Title**: `Industrial Steel Fabrication & Machining | Al Nawras Steel ME`
- **Meta Desc**: `Comprehensive general fabrication, CNC cutting, and technical manpower support for cement and chemical plants.`
- **Hero Text**: `Turnkey Industrial Steel Solutions with Precision Machining and Manpower Support`
- **Key Capabilities**: CNC Plasma Cutting; General Fabrication; Technical Manpower Support.
- **Note**: Confirm with client whether to expand copy specifically for plant machinery, skid units, and custom pressure vessels per Proposal Section 2.

### 3.5 Additional Seeded Sectors (Confirm Retention)
- `/industries/construction` (`Construction & Commercial`)
- `/industries/energy` (`Energy & Power Plants`)

---

## 4. Services Catalog Copy Summary (12 Services in `scripts/seed.mjs`)

1. `preparation-of-fabrication-drawings` — **Preparation of Fabrication Drawings** (3D modeling, detailing, connection specs, shop floor release)
2. `substructure-mast-manufacturing` — **Manufacturing of Substructure Masts** (PSL 1 oilfield & rig standards, high-yield structural alloy steels)
3. `steel-structure-fabrication-erection` — **Fabrication & Erection of Steel Structures** (Industrial, chemical, and cement plants across Middle East)
4. `mud-tank-systems` — **Mud Tank Systems** (Complete fabrication, fitting, internal piping, hydro testing)
5. `piping-solutions` — **Piping Solutions** (Carbon, Stainless 304/316, Alloy steels, NDT/X-ray & hydro testing)
6. `general-fabrication` — **General Fabrication** (Mild steel, stainless steel, aluminum, special alloys)
7. `cnc-plasma-cutting` — **CNC Plasma Cutting & General Machining** (CAD nesting, automated plasma cutting, machining)
8. `steel-material-supply` — **Steel Materials Supply** (Structural sections, plates, pipes, flanges, fittings)
9. `blasting-and-painting` — **Blasting and Painting** (In-house SA 2.5 grit blasting, epoxy/polyurethane/zinc-rich primers, DFT inspection)
10. `installation-and-repair` — **Installation and Repair** (Onsite installation, structural retrofit, field welding & commissioning)
11. `manpower-support` — **Technical Manpower Support** (Foremen, inspectors, engineers)
12. `labour-supply` — **Labour Supply** (Certified welders, fitters, riggers, painters, fabricators)

---

## 5. Case Study Copy Structure (`app/case-studies/[slug]`)

Each case study follows the approved 4-part structure:
1. **Executive Summary & Metadata**: Title, Category, Client *(if non-confidential)*, Location, Year, Steel Tonnage.
2. **The Engineering Challenge**: Operational constraints, tolerances, or compliance requirements.
3. **Fabrication Approach & Solution**: Shop-floor methodology, welding/NDT, surface preparation.
4. **Project Outcome & Deliverables**: Inspection pass rates, delivery performance, field fitment results.

**Currently Seeded Baseline Case Studies (5)**:
- `tva-hopper` (`TVA Hopper`)
- `mock-assembly-substructure` (`Mock Assembly Substructure`)
- `mud-tank-assembly` (`Mud Tank System & Skids`)
- `xdr-4f-mast` (`XDR 4F Mast Fabrication`)
- `piping-spools-assembly` (`High-Pressure Pipe Spools`)

---

## 6. Missing Client Facts, Technical Info, Images & Approvals (Do Not Invent)

| # | Missing Item | Current State in Repo | Required Action from Al Nawras Steel ME |
|---|---|---|---|
| 1 | **Consistent Years of Experience** | `Header.tsx` & `seed.mjs` use `30+ Years`; `industries/[slug]/page.tsx` & Proposal use `38+ Years` (since 1986) | Confirm preferred standard phrasing (`38+ Years` vs `Since 1986 / 40 Years in 2026`). |
| 2 | **Verified Plant Metrics** | `15,000+ m²`, `100+` machines, `150+` professionals, `500+` projects | Confirm exact approved numbers for public display. |
| 3 | **Case Study Client Names, Locations, Years & Tonnages** | `seed.mjs` omits `client`, `location`, `year`, and tonnage figures | Provide non-confidential client names (or sector descriptors), locations, years, and tonnages for the 5+ case studies. |
| 4 | **Real Project & Plant Photography** | `seed.mjs` uses external Unsplash placeholder URLs | Provide high-resolution plant, CNC, blasting bay, and project photos + official logo files. |
| 5 | **Sector Naming & Count Alignment** | Proposal lists 4 core sectors; `seed.mjs` has 6 (`construction` & `energy` extra) and names Steel Structures as `Civil Engineering` and Heavy Industrial Machine Mfg as `Industrial Manufacturing` | Confirm whether to keep all 6 or consolidate to the 4 agreed sectors and align titles. |
| 6 | **ISO Certificate Numbers / PDFs** | ISO 9001:2015, 14001:2015, 45001:2018 listed; `db.json` notes QA PDFs received | Confirm whether certificate numbers/PDFs should be downloadable on `/about`. |
| 7 | **Quarterly Newsletter PDFs & LinkedIn Posts** | `seed.mjs` has 1 sample Q3 2026 newsletter & 1 LinkedIn post | Provide approved newsletter PDFs and executive LinkedIn post links/excerpts. |
| 8 | **Written Management Approval** | Copy, wireframes, and UI/UX specs are drafted | Review and provide written sign-off to close M2. |
