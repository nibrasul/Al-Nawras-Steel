# Al Nawras Steel ME — Contractual Milestone & M2 Execution Tracker

**Project**: Al Nawras Steel Middle East FZC — Website Revamp, CMS, SEO/AEO & CRM Integration  
**Project Code**: `ANS-WEB-2026`  
**Total Contract Value**: ₹1,25,000 INR  
**Authoritative Scope**: Executed Freelance Web Development Agreement & Signed Annexure A  

---

## 1. Contractual Payment & Milestone Schedule

| Stage | Description | Share | Amount | Milestone Status | Payment Status | Notes |
|---|---|---:|---:|---|---|---|
| **M1** | Project Mobilization & Commencement | 30% | ₹37,500 | **COMPLETED** | **PAID** | Advance payment received. Transaction ID, payment date, and receipt number not provided (not invented). |
| **M2** | Design Wireframes, UI/UX Structure & Finalized Copywriting | 20% | ₹25,000 | **IN PROGRESS / ACTIVE** | **UPCOMING** | Active execution stage. Completion requires client/management approval of M2 deliverables. |
| **M3** | Upcoming Implementation & Integration Stage | 30% | ₹37,500 | **UPCOMING** | **UPCOMING** | Pending M2 sign-off. |
| **M4-A** | Post-Launch Trial | 10% | ₹12,500 | **UPCOMING** | **UPCOMING** | Applies only as supported by the amended or otherwise agreed contractual payment schedule. |
| **M4-B** | Final Bug Fixes & Support Completion | 10% | ₹12,500 | **UPCOMING** | **UPCOMING** | Applies only as supported by the amended or otherwise agreed contractual payment schedule. |
| **Total** | | **100%** | **₹1,25,000** | | | |

---

## 2. Milestone 2 (M2) Execution & Approval Workflow

M2 cannot be marked `COMPLETED` until all 6 approval steps below are satisfied:

| Step | Activity | Deliverable / Reference | Status |
|---|---|---|---|
| 1 | Prepare wireframes (IA, desktop & mobile page layouts) | [M2_WIREFRAMES_AND_IA.md](file:///Users/mohammednibrasulhaqq/Documents/Web/Clients/Steel_Fabrication_Services/docs/M2_WIREFRAMES_AND_IA.md) | `COMPLETED — IMPLEMENTED IN NEXT.JS` |
| 2 | Present proposed UI/UX direction & official ANSME Brand Kit | [M2_UI_UX_DESIGN_SYSTEM.md](file:///Users/mohammednibrasulhaqq/Documents/Web/Clients/Steel_Fabrication_Services/docs/M2_UI_UX_DESIGN_SYSTEM.md) | `COMPLETED — ANSME BRAND KIT APPLIED` |
| 3 | Incorporate revisions to conform to agreed requirements | Restored dark-industrial UI, `/talent`, `/careers`, `/blog`, `CaseStudiesFilter`, fixed duplicate titles | `COMPLETED — READY FOR REVIEW` |
| 4 | Finalize website copy & SEO/AEO metadata | [M2_COPYWRITING_AND_CONTENT_AUDIT.md](file:///Users/mohammednibrasulhaqq/Documents/Web/Clients/Steel_Fabrication_Services/docs/M2_COPYWRITING_AND_CONTENT_AUDIT.md) | `IMPLEMENTED — PENDING CLIENT FACTS SIGN-OFF` |
| 5 | Obtain required client / management approval | Written sign-off from Al Nawras Steel ME | `PENDING CLIENT APPROVAL` |
| 6 | Record approval and mark M2 completed | Update `MILESTONE_TRACKER.md` & `db.json` | `PENDING` |

---

## 2B. Website Implementation & QA Status (All Agreed Routes)

| Route | Key Components | Functionality & Build | Responsive QA (`1440/1280/1024/768/390/360`) | Outstanding Dependencies |
|---|---|---|---|---|
| `/` | `Header`, `IndustryCard`, `ProjectCard`, `Footer` | ANSME Brand Kit (`#001F5B` / `#C8202F`, `Rubik` / `Outfit`, official seal), `/blog` & `/talent` links, `npm run build` pass | `PASS` (0 overflow) | Real plant/project photos, confirmed metrics |
| `/about` | `PageHero`, `QuoteForm`, `CertificationCard`, `Footer` | Verified ISO copy, RFQ form | `PASS` (0 overflow) | Confirm Est. 1986 / 150+ / 15,000 m² wording |
| `/industries`, `/industries/[slug]` | `PageHero`, `IndustryCard`, `QuoteForm`, `JsonLd` | 6 sectors, FAQPage JSON-LD | `PASS` (0 overflow) | Confirm sector naming alignment |
| `/services`, `/services/[slug]` | `PageHero`, `CapabilityCard`, `QuoteForm`, `JsonLd` | 12 services, Service JSON-LD, specs | `PASS` (0 overflow) | Service Inventory Confirmation |
| `/case-studies`, `/case-studies/[slug]` | `PageHero`, `CaseStudiesFilter`, `ProjectCard`, `QuoteForm` | Filter by sector/service, 5 baseline case studies | `PASS` (0 overflow) | Client names, tonnages, real photos |
| `/blog`, `/blog/[slug]` | `PageHero`, `ArticleCard`, `QuoteForm` | Database-backed `BlogPost` CMS + fallback | `PASS` (0 overflow) | Approved technical articles |
| `/talent`, `/careers` | `PageHero`, `LinkedInCard`, `QuoteForm` | LinkedIn Talent & Sharjah plant careers | `PASS` (0 overflow) | Executive LinkedIn profiles & open roles |
| `/contact`, `/request-a-quote` | `PageHero`, `QuoteForm` | `/api/lead` + honeypot + encrypted CRM queue | `PASS` (0 overflow) | Live Enterprise CRM API credentials |
| `/admin`, `/admin/insights/linkedin` | `AdminShell`, `middleware.ts` | AES-256-GCM session gate, Lead Queue, Blog CMS, Users, Audit Logs | `PASS` (0 overflow) | Confirm 3 equal admin roles vs RBAC logs |

---

## 3. Pending Client Inputs, Dependencies & Blockers

### Pending Client Information (Required for Final Copy & M2 Sign-Off)
1. **Verified Company Facts & Metrics**: Confirmation of exact years of operation wording ("Since 1986" / "30+ years" vs "38+ years"), facility area (`15,000 m²` / Plot `1L-28,29`, Hamriyah Free Zone), equipment count (`100+`), workforce (`150+`), and project count (`500+`).
2. **Real Case Study Details**: Non-confidential client names, project locations, steel tonnages, completion years, and verified project outcomes for the 5+ regional case studies (currently seeded with baseline summaries in `scripts/seed.mjs`).
3. **High-Resolution Media Assets**: Approved corporate logo files, real plant/workshop photography, project gallery photos, and executive/staff headshots (replace placeholder Unsplash URLs in `scripts/seed.mjs`).
4. **Heavy Industrial Machine Manufacturing**: Clarify whether the 4th core sector from the proposal ("Heavy Industrial Machine Manufacturing") maps to `/industries/industrial` ("Industrial Manufacturing") or requires a dedicated slug/copy alignment, and whether `civil-engineering`, `construction`, and `energy` remain as additional published sectors.
5. **Quarterly Newsletter PDFs & LinkedIn Post Approvals**: Approved Q3/Q4 newsletter PDFs and executive LinkedIn post excerpts (`author`, `position`, `postUrl`).

### External Technical Dependencies (Tracked for M3 Readiness)
- **Enterprise CRM API Documentation & Credentials** (`DEP-001` — Client IT Lead): Endpoint URL, auth type, and custom field mappings (`Industry__c`, `UTM_Source__c`). Safe staging fallback remains active.
- **Analytics & Search Console IDs**: GA4 Measurement ID, GSC verification token, LinkedIn Partner ID.
- **LinkedIn Company Page Authorization** (`DEP-002` — Client Executive).

### Blockers
- **Content & Fact Sign-Off Blocker**: Finalized copywriting cannot be published as approved production copy until Al Nawras Steel ME confirms missing technical specs, case study tonnages/client names, and high-res plant imagery.
- **M2 Sign-Off Dependency**: Written management approval on wireframes, UI/UX direction, and finalized copy is required before closing M2.
