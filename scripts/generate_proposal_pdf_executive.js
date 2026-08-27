const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const generateExecutivePDF = async () => {
  console.log('Generating Executive Edition PDF Proposal with Photos and New Typography...');

  const heroImagePath = path.join(process.cwd(), 'public/images/hero-bg.jpg');
  let heroDataUrl = '';
  if (fs.existsSync(heroImagePath)) {
    const heroBase64 = fs.readFileSync(heroImagePath).toString('base64');
    heroDataUrl = `data:image/jpeg;base64,${heroBase64}`;
  }

  // Industrial photo URLs for sectors and gallery
  const photos = {
    hero: heroDataUrl || 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    steel: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    marine: 'https://images.unsplash.com/photo-1614326014420-1f0c741ca7e1?q=80&w=3132&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    oilgas: 'https://images.unsplash.com/photo-1678532685208-54acdd41187d?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    heavy: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    facility: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
  };

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Al Nawras Steel ME — Executive Project Proposal</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;700&family=Inter:wght@300;400;500;600;700&display=swap');

    @page {
      size: A4 portrait;
      margin: 14mm 12mm 16mm 12mm;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: 'Inter', -apple-system, sans-serif;
      color: #1E293B;
      background-color: #FFFFFF;
      line-height: 1.55;
      font-size: 9.5pt;
    }

    .page {
      page-break-after: always;
      position: relative;
      min-height: 255mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .page:last-child {
      page-break-after: avoid;
    }

    /* Executive Theme Cover Page */
    .executive-cover {
      background-color: #0F172A;
      color: #FFFFFF;
      min-height: 260mm;
      border-radius: 12px;
      overflow: hidden;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1px solid #334155;
    }

    .cover-photo-header {
      position: relative;
      height: 120mm;
      overflow: hidden;
    }

    .cover-photo-header img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.65) contrast(1.1);
    }

    .cover-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(15,23,42,0.3) 0%, rgba(15,23,42,0.95) 100%);
    }

    .cover-badge-bar {
      position: absolute;
      top: 25px;
      left: 30px;
      right: 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .badge-exec {
      background-color: #E11D48;
      color: #FFFFFF;
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 700;
      font-size: 10pt;
      padding: 6px 14px;
      border-radius: 4px;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .cover-content-box {
      padding: 0 35px 35px 35px;
    }

    .cover-title-main {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 32pt;
      font-weight: 800;
      line-height: 1.08;
      color: #FFFFFF;
      letter-spacing: -1px;
      text-transform: uppercase;
      margin-bottom: 12px;
    }

    .cover-subtitle-text {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 12pt;
      color: #F43F5E;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 25px;
    }

    .cover-grid-card {
      background-color: rgba(30, 41, 59, 0.9);
      border: 1px solid rgba(226, 232, 240, 0.15);
      backdrop-filter: blur(10px);
      padding: 22px;
      border-radius: 8px;
      display: grid;
      grid-template-cols: 1fr 1fr;
      gap: 15px;
    }

    .meta-block {
      border-left: 3px solid #E11D48;
      padding-left: 12px;
    }

    .meta-lbl {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 7.5pt;
      color: #94A3B8;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .meta-val {
      font-size: 10pt;
      font-weight: 700;
      color: #F8FAFC;
      margin-top: 2px;
    }

    .cover-footer-text {
      padding: 20px 35px;
      border-top: 1px solid #334155;
      display: flex;
      justify-content: space-between;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 8pt;
      color: #64748B;
    }

    /* Running Header & Footer */
    .running-hdr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid #E11D48;
      padding-bottom: 8px;
      margin-bottom: 16px;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 8pt;
      color: #475569;
      text-transform: uppercase;
    }

    .running-hdr .brand-title {
      font-weight: 700;
      color: #0F172A;
    }

    .running-ftr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #E2E8F0;
      padding-top: 8px;
      margin-top: 18px;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 7.5pt;
      color: #64748B;
    }

    /* Headings */
    h1 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 17pt;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 12px;
      letter-spacing: -0.5px;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    h1::before {
      content: '';
      display: inline-block;
      width: 6px;
      height: 22px;
      background-color: #E11D48;
      border-radius: 2px;
    }

    h2 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 12pt;
      font-weight: 700;
      color: #1E293B;
      margin-top: 14px;
      margin-bottom: 8px;
      text-transform: uppercase;
    }

    h3 {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 9.5pt;
      font-weight: 700;
      color: #E11D48;
      margin-top: 10px;
      margin-bottom: 4px;
      text-transform: uppercase;
    }

    p {
      margin-bottom: 10px;
      color: #334155;
      text-align: justify;
    }

    ul, ol {
      margin-left: 18px;
      margin-bottom: 12px;
      color: #334155;
    }

    li {
      margin-bottom: 4px;
    }

    /* Tables */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0;
      font-size: 8.5pt;
    }

    th {
      background-color: #0F172A;
      color: #FFFFFF;
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 7.5pt;
      padding: 8px 10px;
      text-align: left;
      border: 1px solid #0F172A;
    }

    td {
      padding: 7px 10px;
      border: 1px solid #E2E8F0;
      color: #334155;
      vertical-align: top;
    }

    tr:nth-child(even) td {
      background-color: #F8FAFC;
    }

    .total-row td {
      background-color: #FFF1F2;
      font-weight: 800;
      color: #BE123C;
      border-top: 2px solid #E11D48;
    }

    /* Cards & Photo Showcases */
    .photo-card-grid {
      display: grid;
      grid-template-cols: 1fr 1fr;
      gap: 12px;
      margin: 12px 0;
    }

    .photo-card {
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      overflow: hidden;
      background-color: #FFFFFF;
    }

    .photo-card img {
      width: 100%;
      height: 38mm;
      object-fit: cover;
    }

    .photo-card-body {
      padding: 10px;
    }

    .photo-card-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-weight: 700;
      font-size: 9.5pt;
      color: #0F172A;
      margin-bottom: 4px;
    }

    .photo-card-desc {
      font-size: 8pt;
      color: #64748B;
      line-height: 1.4;
    }

    .callout-box {
      background-color: #F8FAFC;
      border: 1px solid #CBD5E1;
      border-left: 4px solid #0F172A;
      padding: 12px 15px;
      border-radius: 4px;
      margin: 12px 0;
    }

    .callout-box.alert-important {
      background-color: #FFF1F2;
      border-color: #FECDD3;
      border-left-color: #E11D48;
    }

    .callout-title {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 8.5pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #0F172A;
      margin-bottom: 4px;
    }

    .callout-box.alert-important .callout-title {
      color: #9F1239;
    }

    .grid-2 {
      display: grid;
      grid-template-cols: 1fr 1fr;
      gap: 12px;
      margin: 10px 0;
    }

    .card-stat {
      background-color: #F8FAFC;
      border: 1px solid #E2E8F0;
      padding: 10px;
      border-radius: 4px;
    }

    .card-stat-value {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 14pt;
      font-weight: 800;
      color: #0F172A;
    }

    .card-stat-label {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 7.5pt;
      color: #E11D48;
      font-weight: 700;
      text-transform: uppercase;
    }

    .diagram-box {
      background-color: #0F172A;
      color: #38BDF8;
      font-family: 'Space Grotesk', monospace;
      font-size: 8pt;
      padding: 12px;
      border-radius: 6px;
      margin: 12px 0;
      white-space: pre-wrap;
      line-height: 1.4;
      border: 1px solid #334155;
    }

    .signature-block {
      margin-top: 25px;
      display: grid;
      grid-template-cols: 1fr 1fr;
      gap: 30px;
    }

    .signature-box {
      border-top: 1.5px solid #94A3B8;
      padding-top: 8px;
      font-size: 8.5pt;
    }

  </style>
</head>
<body>

  <!-- PAGE 1: COVER PAGE -->
  <div class="page">
    <div class="executive-cover">
      <div class="cover-photo-header">
        <img src="${photos.hero}" alt="Al Nawras Steel Fabrication Facility" />
        <div class="cover-overlay"></div>
        <div class="cover-badge-bar">
          <div class="badge-exec">AL NAWRAS STEEL ME</div>
          <div style="font-family: 'Space Grotesk', sans-serif; font-size: 8.5pt; color: #E2E8F0; text-transform: uppercase;">EXECUTIVE PROPOSAL EDITION</div>
        </div>
      </div>

      <div class="cover-content-box">
        <div class="cover-title-main">Technical & Commercial<br/>Project Proposal</div>
        <div class="cover-subtitle-text">Website Revamp, CMS, SEO/AEO & Enterprise CRM Integration</div>

        <div class="cover-grid-card">
          <div class="meta-block">
            <div class="meta-lbl">Client Legal Name</div>
            <div class="meta-val">Al Nawras Steel Middle East FZC</div>
          </div>
          <div class="meta-block">
            <div class="meta-lbl">Operational Location</div>
            <div class="meta-val">Hamriyah Free Zone, Sharjah & Dubai, UAE</div>
          </div>
          <div class="meta-block">
            <div class="meta-lbl">Primary Website Domain</div>
            <div class="meta-val">https://www.alnawrassteel.me/</div>
          </div>
          <div class="meta-block">
            <div class="meta-lbl">Document Reference</div>
            <div class="meta-val">AN-PROPOSAL-EXECUTIVE-2026</div>
          </div>
        </div>
      </div>

      <div class="cover-footer-text">
        <div>CONFIDENTIAL & PROPRIETARY — AL NAWRAS STEEL ME</div>
        <div>DATE: AUGUST 2026 | VALIDITY: 15 DAYS</div>
      </div>
    </div>
  </div>

  <!-- PAGE 2: EXECUTIVE SUMMARY & FACILITY SHOWCASE -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Executive Proposal Ref: AN-PROPOSAL-EXECUTIVE-2026</span>
      </div>

      <h1>1. Executive Summary & Corporate Rationale</h1>

      <p>
        <strong>Al Nawras Steel Middle East FZC ("Al Nawras Steel ME")</strong> is an established industrial leader operating from a 15,000 m² heavy steel fabrication plant in Hamriyah Free Zone, Sharjah, UAE. Operating since 1986, the company delivers certified fabrication and engineering solutions across key sectors, including Steel Structures, Marine Engineering, Oil & Gas, and Heavy Industrial Machine Manufacturing.
      </p>

      <div class="photo-card" style="margin: 12px 0;">
        <img src="${photos.facility}" alt="Sharjah Heavy Steel Fabrication Plant" />
        <div class="photo-card-body">
          <div class="photo-card-title">Hamriyah Free Zone Facility — Sharjah, UAE</div>
          <div class="photo-card-desc">15,000 m² dedicated heavy steel fabrication plant equipped with CNC plasma cutters, overhead cranes, and in-house SA 2.5 grit blasting & industrial coating shops.</div>
        </div>
      </div>

      <p>
        To align Al Nawras Steel ME's digital presence with its position in the Middle East and international markets, this project delivers a <strong>comprehensive revamp and enhancement of the existing website</strong>. Rather than abandoning established assets, this engagement reviews, preserves, and builds upon the existing platform—radically improving UI/UX design, mobile responsiveness, sector-specific landing pages, structured case study management, quarterly newsletter distribution, staff LinkedIn content integration, technical SEO/AEO architecture, and direct API synchronization with the company's custom Enterprise CRM.
      </p>

      <div class="grid-2">
        <div class="card-stat">
          <div class="card-stat-value">15,000 m²</div>
          <div class="card-stat-label">Heavy Fabrication Facility</div>
        </div>
        <div class="card-stat">
          <div class="card-stat-value">38+ Years</div>
          <div class="card-stat-label">Engineering Excellence (Est. 1986)</div>
        </div>
      </div>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 2 of 25</div>
    </div>
  </div>

  <!-- PAGE 3: PROJECT UNDERSTANDING & EXISTING WEBSITE REVAMP -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 2: Project Understanding</span>
      </div>

      <h1>2. Project Understanding & Strategic Approach</h1>

      <p>
        The primary project reference is the existing Al Nawras Steel ME website: 
        <a href="https://www.alnawrassteel.me/">https://www.alnawrassteel.me/</a>.
      </p>

      <div class="callout-box alert-important">
        <div class="callout-title">CRITICAL STRATEGIC DIRECTIVE — EXISTING WEBSITE REVAMP</div>
        The client explicitly clarified that they want to keep and revamp their existing website, rather than creating a completely new website from scratch. The project is an <strong>Existing Website Revamp & Enhancement</strong>.
      </div>

      <h2>Key Enhancement Modules</h2>
      <table>
        <thead>
          <tr>
            <th>Module</th>
            <th>Current Website State</th>
            <th>Revamped Production State</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Visual Design</strong></td>
            <td>Basic legacy layout</td>
            <td>Premium industrial corporate aesthetic (Dark Charcoal/White/Red)</td>
          </tr>
          <tr>
            <td><strong>Mobile UX</strong></td>
            <td>Non-optimized navigation</td>
            <td>100% responsive fluid layout with mobile menu drawer</td>
          </tr>
          <tr>
            <td><strong>Project Listings</strong></td>
            <td>Static unorganized text</td>
            <td>Structured Case Study Database ("store") with filters & media</td>
          </tr>
          <tr>
            <td><strong>Lead Handling</strong></td>
            <td>Basic email form submission</td>
            <td>Direct REST API dispatch to custom Enterprise CRM + Retry Queue</td>
          </tr>
          <tr>
            <td><strong>SEO & AEO</strong></td>
            <td>Basic tags</td>
            <td>Dynamic XML sitemap, Schema.org JSON-LD, robots.txt & FAQ schema</td>
          </tr>
          <tr>
            <td><strong>Content Management</strong></td>
            <td>Developer dependent</td>
            <td>Role-based Admin CMS for case studies, insights, and media</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 3 of 25</div>
    </div>
  </div>

  <!-- PAGE 4: MANDATORY CLIENT CLARIFICATIONS -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 3: Mandatory Clarifications</span>
      </div>

      <h1>3. Mandatory Client Clarifications</h1>

      <div class="callout-box">
        <div class="callout-title">1. ENTERPRISE CRM INTEGRATION</div>
        <p style="margin-bottom:0;">
          The client operates a <strong>custom-made Enterprise CRM equipped with API access</strong>. The scope is strictly the technical integration of website lead capture forms with the client's existing custom Enterprise CRM via REST/JSON API endpoints provided by the client. Building a new CRM is explicitly excluded.
        </p>
      </div>

      <div class="callout-box">
        <div class="callout-title">2. "STORE" DEFINITION — CASE STUDY & PROJECT STORAGE</div>
        <p style="margin-bottom:0;">
          The client clarified that "store" does NOT mean an e-commerce store. It means a <strong>structured storage and management system for projects and future case studies</strong>. E-commerce functionality (shopping carts, checkout, payment gateways, product purchasing) is strictly excluded.
        </p>
      </div>

      <div class="callout-box">
        <div class="callout-title">3. MAJOR TARGET INDUSTRIES</div>
        <p style="margin-bottom:0;">
          The client identified the major target industries as: <strong>Steel Structures, Marine Engineering, Oil & Gas, and Heavy Industrial Machine Manufacturing</strong>. Dedicated landing pages must be built for each of these four sectors.
        </p>
      </div>

      <div class="callout-box">
        <div class="callout-title">4. EXISTING WEBSITE REVAMP</div>
        <p style="margin-bottom:0;">
          The project is an <strong>Existing Website Revamp & Enhancement</strong>. Established content, URLs, and corporate information will be preserved and upgraded rather than built ground-up independently.
        </p>
      </div>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 4 of 25</div>
    </div>
  </div>

  <!-- PAGE 5: COMPLETE WEBSITE UI/UX REVAMP -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 4: UI/UX Redesign Scope</span>
      </div>

      <h1>4. Complete Website UI/UX Revamp</h1>

      <p>
        The visual redesign delivers a <strong>Premium Industrial Corporate</strong> aesthetic tailored for Dubai and GCC B2B clients, using modern typography and high-impact structural layouts.
      </p>

      <h2>Design System Foundations</h2>
      <ul>
        <li><strong>Color Tokens:</strong> Deep Industrial Obsidian (#07090D), Charcoal Surface (#0F1218), Crisp White (#FFFFFF), Metallic Slate (#E2E8F0), and Al Nawras Crimson (#E11D48).</li>
        <li><strong>Typography System:</strong> Modern font hierarchy pairing Plus Jakarta Sans (headers) with Space Grotesk (metrics & labels) and Inter (body copy).</li>
        <li><strong>Component System:</strong> Standardized card frames, primary red buttons with arrow indicators, technical badges, modal dialogs, and alert banners.</li>
        <li><strong>Navigation Architecture:</strong> Dark topbar displaying ISO standards and contact details, paired with a white sticky navbar featuring mega-menu dropdowns for Industries and Services.</li>
      </ul>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 5 of 25</div>
    </div>
  </div>

  <!-- PAGE 6: HOMEPAGE SPECIFICATION -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 5: Homepage Specification</span>
      </div>

      <h1>5. Homepage Architectural Specification</h1>

      <ol>
        <li><strong>Hero Section:</strong> High-impact background video loop (/videos/steel.mp4), value proposition, ISO certification badges, micro stats, and primary Request a Quote CTA.</li>
        <li><strong>Stats Counter Bar:</strong> Clean light bar highlighting 15,000+ m² plant area, 100+ equipment count, 150+ skilled staff, and 500+ project track record.</li>
        <li><strong>Industries We Serve:</strong> 5-column grid featuring Steel Structures, Marine Engineering, Oil & Gas, Heavy Industrial Manufacturing, and Power Infrastructure.</li>
        <li><strong>Our Core Capabilities:</strong> 6-column dark obsidian grid highlighting Engineering, Steel Fabrication, CNC Plasma Cutting, Blasting & Painting, Piping Solutions, and Installation.</li>
        <li><strong>Featured Projects Showcase:</strong> Card showcase featuring category tags, project titles, client locations, and direct case study links.</li>
        <li><strong>Company & Facility Section:</strong> 3-column section highlighting 38+ years of engineering experience, facility virtual video tour, and ISO certification cards.</li>
        <li><strong>Insights & Corporate Feed:</strong> 3-column section featuring technical articles, quarterly newsletter archives, and staff LinkedIn highlights.</li>
        <li><strong>Pre-Footer Conversion Banner:</strong> High-contrast CTA banner ("LET'S BUILD SOMETHING STRONGER TOGETHER") leading directly to quote request modal.</li>
      </ol>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 6 of 25</div>
    </div>
  </div>

  <!-- PAGE 7: INDUSTRY-SPECIFIC LANDING PAGES WITH PHOTOS -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 6: Industry Landing Pages</span>
      </div>

      <h1>6. Industry-Specific Landing Pages</h1>

      <p>
        Dedicated landing pages engineered for the four major target sectors:
      </p>

      <div class="photo-card-grid">
        <div class="photo-card">
          <img src="${photos.steel}" alt="Steel Structures" />
          <div class="photo-card-body">
            <div class="photo-card-title">1. Steel Structures</div>
            <div class="photo-card-desc">Industrial plants, commercial frames, warehouses, and heavy structural steelwork built to international structural codes.</div>
          </div>
        </div>

        <div class="photo-card">
          <img src="${photos.marine}" alt="Marine Engineering" />
          <div class="photo-card-body">
            <div class="photo-card-title">2. Marine Engineering</div>
            <div class="photo-card-desc">Shipyard fabrications, vessel structural components, offshore modules, and marine-grade protective coating solutions.</div>
          </div>
        </div>

        <div class="photo-card">
          <img src="${photos.oilgas}" alt="Oil & Gas" />
          <div class="photo-card-body">
            <div class="photo-card-title">3. Oil & Gas</div>
            <div class="photo-card-desc">Substructure masts (PSL-1 spec), mud tank systems, high-pressure spools, subsea skids, and ASME compliant fabrications.</div>
          </div>
        </div>

        <div class="photo-card">
          <img src="${photos.heavy}" alt="Heavy Industrial Manufacturing" />
          <div class="photo-card-body">
            <div class="photo-card-title">4. Heavy Industrial Machine Mfg</div>
            <div class="photo-card-desc">Custom industrial machine frames, skid-mounted units, material handling structures, and heavy machinery components.</div>
          </div>
        </div>
      </div>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 7 of 25</div>
    </div>
  </div>

  <!-- PAGE 8: SERVICES & CAPABILITIES ARCHITECTURE -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 7: Services Catalog</span>
      </div>

      <h1>7. Services & Capabilities Architecture</h1>

      <table>
        <thead>
          <tr>
            <th>Service Name</th>
            <th>Technical Scope & Process</th>
            <th>Materials & Compliance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Preparation of Fabrication Drawings</strong></td>
            <td>3D modeling, shop detailing, connection specs, client approval release</td>
            <td>Tekla / CAD specs</td>
          </tr>
          <tr>
            <td><strong>Manufacturing of Substructure Masts</strong></td>
            <td>PSL-1 spec masts, precision welding, load testing support</td>
            <td>High-Yield Structural Alloy</td>
          </tr>
          <tr>
            <td><strong>Mud Tank Systems</strong></td>
            <td>Plate cutting, tank shell welding, internal piping, hydro testing</td>
            <td>Heavy Plate, Carbon Pipe</td>
          </tr>
          <tr>
            <td><strong>Piping Solutions</strong></td>
            <td>Spool fabrication, welder qualification, NDT/X-Ray, hydro testing</td>
            <td>Carbon, Stainless (304/316), Alloy</td>
          </tr>
          <tr>
            <td><strong>Steel Structure Fabrication & Erection</strong></td>
            <td>Material cutting, certified fitting/welding, crane erection</td>
            <td>Beams, Columns, Trusses</td>
          </tr>
          <tr>
            <td><strong>CNC Plasma Cutting & Machining</strong></td>
            <td>CAD profile import, CNC nesting, plasma cutting, edge machining</td>
            <td>Steel Plates up to heavy thickness</td>
          </tr>
          <tr>
            <td><strong>In-House Blasting & Painting</strong></td>
            <td>Grit blasting to SA 2.5, epoxy primer, intermediate & topcoat</td>
            <td>15,000 sqm dedicated facility</td>
          </tr>
          <tr>
            <td><strong>Installation & Repair</strong></td>
            <td>Field mobilization, structural retrofit, onsite repair, commissioning</td>
            <td>Onsite certified personnel</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 8 of 25</div>
    </div>
  </div>

  <!-- PAGE 9: CASE STUDY STORAGE SYSTEM -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 8: Case Study System</span>
      </div>

      <h1>8. Case Study Storage & Management System</h1>

      <p>
        Transformation of static project listings into a structured Case Study Database ("store"):
      </p>

      <h2>Individual Case Study Detail Structure</h2>
      <ul>
        <li><strong>Project Summary:</strong> Title, client location, sector tag, completion year.</li>
        <li><strong>Industrial Challenge:</strong> Technical constraints, structural requirements, and client objectives.</li>
        <li><strong>Engineering Solution:</strong> Fabrication methodology, material selection, and plant processes.</li>
        <li><strong>Delivered Outcomes:</strong> Material tonnage, NDT pass rates, delivery timelines, and safety records.</li>
        <li><strong>Media Gallery:</strong> High-resolution fabrication photos and video walk-throughs.</li>
      </ul>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 9 of 25</div>
    </div>
  </div>

  <!-- PAGE 10: FUTURE CASE STUDIES CMS -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 9: CMS & Case Studies</span>
      </div>

      <h1>9. Future Case Studies CMS Specifications</h1>

      <p>
        Full CRUD operations (Create, Read, Update, Delete, Draft, Publish, Feature) for non-technical staff to manage future case studies.
      </p>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 10 of 25</div>
    </div>
  </div>

  <!-- PAGE 11: QUARTERLY NEWSLETTER SECTION -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 10: Newsletter Section</span>
      </div>

      <h1>10. Quarterly Newsletter & Insights Section</h1>

      <p>
        Dedicated publication hub for corporate quarterly newsletters and engineering reports with tracking.
      </p>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 11 of 25</div>
    </div>
  </div>

  <!-- PAGE 12: LINKEDIN STAFF CONTENT INTEGRATION -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 11: LinkedIn Integration</span>
      </div>

      <h1>11. LinkedIn Staff Content Integration</h1>

      <div class="callout-box alert-important">
        <div class="callout-title">RELIABILITY RULE — CMS FALLBACK ARCHITECTURE</div>
        To prevent browser scraping failures, a CMS-managed LinkedIn Highlights system stores approved post excerpts in PostgreSQL. If the official LinkedIn API is configured, backend background workers refresh posts automatically.
      </div>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 12 of 25</div>
    </div>
  </div>

  <!-- PAGE 13: TECHNICAL SEO REVAMP -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 12: SEO Architecture</span>
      </div>

      <h1>12. Technical Search Engine Optimization (SEO)</h1>

      <ul>
        <li>Dynamic XML sitemap (/sitemap.xml)</li>
        <li>Robots.txt & Canonical tags</li>
        <li>PageSEO title & meta description manager</li>
        <li>Semantic HTML5 heading structure</li>
      </ul>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 13 of 25</div>
    </div>
  </div>

  <!-- PAGE 14: ANSWER ENGINE OPTIMIZATION (AEO) -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 13: AEO Architecture</span>
      </div>

      <h1>13. Answer Engine Optimization (AEO)</h1>

      <p>Schema.org JSON-LD structured data (Organization, Service, FAQPage, BreadcrumbList) for AI search discoverability.</p>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 14 of 25</div>
    </div>
  </div>

  <!-- PAGE 15: GA4, GSC & LINKEDIN INSIGHT TAG -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 14: Analytics & Tracking</span>
      </div>

      <h1>14. Analytics & Tracking Integration</h1>

      <p>Google Analytics 4 event tracking, Google Search Console verification, and LinkedIn Insight Tag partner conversion tracking.</p>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 15 of 25</div>
    </div>
  </div>

  <!-- PAGE 16: ENTERPRISE CRM API INTEGRATION -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 15: Enterprise CRM API</span>
      </div>

      <h1>15. Enterprise CRM API Integration Specification</h1>

      <div class="diagram-box">
[ Visitor Submission ] ──► [ Next.js API Proxy /api/lead ] ──► [ PostgreSQL DB (PENDING) ]
                                                                          │
                                                                          ▼
                                                              [ External Enterprise CRM API ]
      </div>

      <h2>Persistence-First Rule</h2>
      <p>Every lead submission is immediately saved to PostgreSQL before external CRM dispatch.</p>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 16 of 25</div>
    </div>
  </div>

  <!-- PAGE 17: REQUEST A QUOTE ENGINE -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 16: Quote Engine</span>
      </div>

      <h1>16. Universal Lead Capture & Quote Engine</h1>

      <p>Multi-step quote request modal (/request-a-quote), contact form, and newsletter subscription form connected to CRM API.</p>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 17 of 25</div>
    </div>
  </div>

  <!-- PAGE 18: CMS / ADMIN CONTROL PLATFORM -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 17: Admin Platform</span>
      </div>

      <h1>17. Administration & Content Control Platform (/admin)</h1>

      <p>Role-Based Access Control (SUPER_ADMIN, CONTENT_MANAGER, LEAD_MANAGER, SALES, SEO_MANAGER) for managing leads, CRM audit logs, media library, case studies, and insights.</p>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 18 of 25</div>
    </div>
  </div>

  <!-- PAGE 19: RESPONSIVE DESIGN & PERFORMANCE -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 18: Performance</span>
      </div>

      <h1>18. Responsive Design & Performance Budgets</h1>

      <p>Low JavaScript payload (<90 kB shared JS bundle), WebP image compression, and WCAG accessibility standards.</p>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 19 of 25</div>
    </div>
  </div>

  <!-- PAGE 20: QA & DEPLOYMENT PROTOCOL -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 19: QA & Deployment</span>
      </div>

      <h1>19. Quality Assurance & Deployment Protocol</h1>

      <p>Functional lead testing, cross-browser testing (Chrome, Safari, Edge, Mobile), SSL setup, and production deployment on alnawrassteel.me.</p>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 20 of 25</div>
    </div>
  </div>

  <!-- PAGE 21: 7-WEEK PROJECT TIMELINE -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 20: Timeline</span>
      </div>

      <h1>20. 7-Week Project Timeline & Schedule</h1>

      <table>
        <thead>
          <tr>
            <th>Phase</th>
            <th>Timeline</th>
            <th>Key Deliverables</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Week 1</strong></td><td>Discovery & Audit</td><td>Technical audit, URL mapping, CRM schema, UI/UX wireframes.</td></tr>
          <tr><td><strong>Week 2</strong></td><td>Design System</td><td>Component design system, typography, color tokens, layout approval.</td></tr>
          <tr><td><strong>Week 3</strong></td><td>Frontend Revamp</td><td>Next.js 14 App Router, homepage, header/footer, mobile drawer.</td></tr>
          <tr><td><strong>Week 4</strong></td><td>Sectors & Services</td><td>4 sector landing pages, service catalog, case study templates.</td></tr>
          <tr><td><strong>Week 5</strong></td><td>Newsletter & CMS</td><td>Newsletter hub, LinkedIn highlights widget, admin shell (/admin).</td></tr>
          <tr><td><strong>Week 6</strong></td><td>CRM API & SEO/AEO</td><td>CRM API proxy, GA4 tracking, GSC submission, Schema.org JSON-LD.</td></tr>
          <tr><td><strong>Week 7</strong></td><td>QA & Launch</td><td>Cross-browser testing, CRM lead smoke test, UAT sign-off, launch.</td></tr>
        </tbody>
      </table>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 21 of 25</div>
    </div>
  </div>

  <!-- PAGE 22: COMMERCIAL PRICING OPTIONS -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 21: Commercial Options</span>
      </div>

      <h1>21. Commercial Investment Options</h1>

      <div class="callout-box">
        <div class="callout-title">OPTION A — CLIENT PROVIDES CONTENT & ASSETS</div>
        <div style="font-size: 14pt; font-weight: 800; color: #0F172A; margin: 4px 0;">₹1,00,000 INR (One Lakh Indian Rupees)</div>
        <p style="margin-bottom:0;">Client provides all finalized copy, industry texts, service details, photos, and assets. Developer executes UI/UX, development, CMS, CRM API, SEO/AEO, analytics, QA, and deployment.</p>
      </div>

      <div class="callout-box alert-important">
        <div class="callout-title">RECOMMENDED — OPTION B (CONTENT PREPARATION INCLUDED)</div>
        <div style="font-size: 16pt; font-weight: 900; color: #E11D48; margin: 4px 0;">₹1,25,000 INR (One Lakh Twenty-Five Thousand Indian Rupees)</div>
        <p style="margin-bottom:0;">Includes Option A PLUS comprehensive content review, sector landing page copy structuring, case study organization, newsletter formatting, content migration assistance, and presentation formatting.</p>
      </div>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 22 of 25</div>
    </div>
  </div>

  <!-- PAGE 23: OPTION B COST BREAKDOWN -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 22: Cost Breakdown</span>
      </div>

      <h1>22. Itemized Cost Breakdown (Option B)</h1>

      <table>
        <thead>
          <tr>
            <th>Item Deliverable</th>
            <th>Scope Description</th>
            <th>Investment (INR)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>01. UI/UX Redesign & Design System</strong></td><td>Industrial corporate visual redesign, typography system, color tokens, responsive navigation.</td><td>₹25,000</td></tr>
          <tr><td><strong>02. Existing Website Frontend Revamp</strong></td><td>Next.js 14 App Router migration, homepage layout revamp, stats bar, about section.</td><td>₹28,000</td></tr>
          <tr><td><strong>03. Industry & Service Pages</strong></td><td>4 sector landing pages + 12 service catalog pages.</td><td>₹12,000</td></tr>
          <tr><td><strong>04. Case Study Management System</strong></td><td>Projects database, case study listing, detail page architecture, CMS editor.</td><td>₹10,000</td></tr>
          <tr><td><strong>05. Newsletter, Insights & LinkedIn</strong></td><td>Quarterly newsletter archive, PDF download tracking, CMS LinkedIn highlights.</td><td>₹6,000</td></tr>
          <tr><td><strong>06. Enterprise CRM API Integration</strong></td><td>Decoupled CRM API proxy, PostgreSQL lead queue, retry worker, audit log.</td><td>₹12,000</td></tr>
          <tr><td><strong>07. Analytics & Tracking Setup</strong></td><td>Google Analytics 4 event tracking, Google Search Console verification, LinkedIn Insight Tag.</td><td>₹6,000</td></tr>
          <tr><td><strong>08. Technical SEO & AEO Architecture</strong></td><td>Dynamic sitemap generator, robots.txt, canonical URLs, Schema.org JSON-LD data.</td><td>₹9,000</td></tr>
          <tr><td><strong>09. Responsive & Performance</strong></td><td>Core Web Vitals optimization, image compression, WCAG accessibility standards.</td><td>₹5,000</td></tr>
          <tr><td><strong>10. QA, Deployment & Launch Support</strong></td><td>End-to-end quotation smoke testing, server setup, SSL, 30-day post-launch warranty.</td><td>₹12,000</td></tr>
          <tr class="total-row">
            <td colspan="2"><strong>TOTAL COMMERCIAL INVESTMENT (RECOMMENDED PACKAGE B)</strong></td>
            <td><strong>₹1,25,000 INR</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 23 of 25</div>
    </div>
  </div>

  <!-- PAGE 24: PAYMENT SCHEDULE & TERMS -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 23: Payment Terms</span>
      </div>

      <h1>23. Payment Schedule & Client Responsibilities</h1>

      <table>
        <thead>
          <tr>
            <th>Milestone</th>
            <th>Deliverable Trigger</th>
            <th>Percentage</th>
            <th>Amount (INR)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Milestone 1</strong></td><td>Project Commencement & Contract Signing</td><td><strong>40%</strong></td><td><strong>₹50,000</strong></td></tr>
          <tr><td><strong>Milestone 2</strong></td><td>UI/UX Design System Approval & Core Build</td><td><strong>30%</strong></td><td><strong>₹37,500</strong></td></tr>
          <tr><td><strong>Milestone 3</strong></td><td>Feature Completion (CMS, Sector Pages, CRM) & UAT</td><td><strong>20%</strong></td><td><strong>₹25,000</strong></td></tr>
          <tr><td><strong>Milestone 4</strong></td><td>Final QA, Deployment & Launch Sign-Off</td><td><strong>10%</strong></td><td><strong>₹12,500</strong></td></tr>
        </tbody>
      </table>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 24 of 25</div>
    </div>
  </div>

  <!-- PAGE 25: EXCLUSIONS & SIGN-OFF -->
  <div class="page">
    <div>
      <div class="running-hdr">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 24: Sign-Off</span>
      </div>

      <h1>25. Assumptions, Exclusions & Formal Sign-Off</h1>

      <p>Scope excludes web domain/server fees, custom CRM internal development, third-party API fees, professional photo/video shoots, and e-commerce carts.</p>

      <div class="signature-block">
        <div class="signature-box">
          <strong>PREPARED & SUBMITTED BY:</strong><br/><br/>
          Antigravity Technical Engineering Team<br/>
          Date: August 2026
        </div>
        <div class="signature-box">
          <strong>ACCEPTED & APPROVED BY:</strong><br/><br/>
          Al Nawras Steel Middle East FZC<br/>
          Authorized Signatory / Date
        </div>
      </div>
    </div>

    <div class="running-ftr">
      <div>Al Nawras Steel ME — Executive Technical & Commercial Proposal</div>
      <div>Page 25 of 25</div>
    </div>
  </div>

</body>
</html>
  `;

  const pdfPath = path.join(process.cwd(), 'AL_NAWRAS_STEEL_PROPOSAL_EXECUTIVE_EDITION.pdf');

  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '10mm',
        bottom: '10mm',
        left: '10mm',
        right: '10mm'
      }
    });

    await browser.close();
    console.log(`Executive PDF successfully generated at: ${pdfPath}`);
  } catch (error) {
    console.error('Error generating Executive PDF:', error);
    process.exit(1);
  }
};

generateExecutivePDF();
