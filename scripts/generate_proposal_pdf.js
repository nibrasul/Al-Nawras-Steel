const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const generateProposalPDF = async () => {
  console.log('Starting PDF generation for Al Nawras Steel ME Proposal...');

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Al Nawras Steel ME — Technical & Commercial Project Proposal</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&family=Outfit:wght@400;600;700;800;900&display=swap');

    @page {
      size: A4 portrait;
      margin: 16mm 14mm 18mm 14mm;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #1E293B;
      background-color: #FFFFFF;
      line-height: 1.55;
      font-size: 10pt;
    }

    .page {
      page-break-after: always;
      position: relative;
      min-height: 250mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .page:last-child {
      page-break-after: avoid;
    }

    /* Cover Page Styling */
    .cover-page {
      background-color: #07090D;
      color: #FFFFFF;
      padding: 30px;
      border-radius: 8px;
      border: 1px solid #1E293B;
      position: relative;
      overflow: hidden;
      min-height: 260mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .cover-header {
      border-bottom: 2px solid #DC2626;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }

    .brand-badge {
      display: inline-block;
      background-color: #DC2626;
      color: #FFFFFF;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 800;
      font-size: 11pt;
      padding: 6px 14px;
      border-radius: 4px;
      letter-spacing: 1px;
      margin-bottom: 12px;
    }

    .cover-title {
      font-family: 'Outfit', sans-serif;
      font-size: 28pt;
      font-weight: 900;
      line-height: 1.1;
      letter-spacing: -0.5px;
      color: #FFFFFF;
      text-transform: uppercase;
      margin-bottom: 10px;
    }

    .cover-subtitle {
      font-family: 'JetBrains Mono', monospace;
      font-size: 13pt;
      color: #EF4444;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .cover-grid {
      display: grid;
      grid-template-cols: 1fr;
      gap: 15px;
      margin: 25px 0;
      background-color: #0F1218;
      border: 1px solid #1E293B;
      padding: 20px;
      border-radius: 6px;
    }

    .cover-meta-item {
      border-left: 3px solid #DC2626;
      padding-left: 12px;
    }

    .cover-meta-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 8pt;
      color: #94A3B8;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .cover-meta-value {
      font-size: 10.5pt;
      font-weight: 700;
      color: #F8FAFC;
      margin-top: 2px;
    }

    .cover-footer {
      border-top: 1px solid #1E293B;
      padding-top: 15px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 8pt;
      color: #64748B;
      display: flex;
      justify-content: space-between;
    }

    /* Content Header & Footer */
    .running-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1.5px solid #E2E8F0;
      padding-bottom: 8px;
      margin-bottom: 18px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      color: #64748B;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .running-header .brand-title {
      font-weight: 700;
      color: #0F172A;
    }

    .running-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #E2E8F0;
      padding-top: 8px;
      margin-top: 20px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      color: #64748B;
    }

    /* Headings */
    h1 {
      font-family: 'Outfit', sans-serif;
      font-size: 18pt;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 12px;
      letter-spacing: -0.3px;
      text-transform: uppercase;
      border-left: 4px solid #DC2626;
      padding-left: 10px;
    }

    h2 {
      font-family: 'Outfit', sans-serif;
      font-size: 13pt;
      font-weight: 700;
      color: #1E293B;
      margin-top: 14px;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: -0.2px;
    }

    h3 {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10pt;
      font-weight: 700;
      color: #DC2626;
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
      font-size: 9pt;
    }

    th {
      background-color: #0F172A;
      color: #FFFFFF;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 8pt;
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
      background-color: #FEF2F2;
      font-weight: 800;
      color: #991B1B;
      border-top: 2px solid #DC2626;
    }

    /* Callout & Alert Boxes */
    .callout-box {
      background-color: #F8FAFC;
      border: 1px solid #CBD5E1;
      border-left: 4px solid #0F172A;
      padding: 12px 15px;
      border-radius: 4px;
      margin: 12px 0;
    }

    .callout-box.alert-important {
      background-color: #FEF2F2;
      border-color: #FCA5A5;
      border-left-color: #DC2626;
    }

    .callout-title {
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.5pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #0F172A;
      margin-bottom: 4px;
    }

    .callout-box.alert-important .callout-title {
      color: #991B1B;
    }

    .badge-inline {
      display: inline-block;
      background-color: #0F172A;
      color: #FFFFFF;
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 3px;
      margin-right: 6px;
    }

    .badge-red {
      background-color: #DC2626;
    }

    .badge-recommended {
      background-color: #166534;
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
      font-family: 'Outfit', sans-serif;
      font-size: 14pt;
      font-weight: 800;
      color: #0F172A;
    }

    .card-stat-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      color: #DC2626;
      font-weight: 700;
      text-transform: uppercase;
    }

    .diagram-box {
      background-color: #07090D;
      color: #38BDF8;
      font-family: 'JetBrains Mono', monospace;
      font-size: 8pt;
      padding: 12px;
      border-radius: 6px;
      margin: 12px 0;
      white-space: pre-wrap;
      line-height: 1.4;
      border: 1px solid #1E293B;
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
    <div class="cover-page">
      <div>
        <div class="cover-header">
          <div class="brand-badge">AL NAWRAS STEEL ME</div>
          <div class="cover-title">Technical & Commercial<br/>Project Proposal</div>
          <div class="cover-subtitle">Website Revamp, CMS, SEO/AEO & Enterprise CRM Integration</div>
        </div>

        <p style="color: #94A3B8; font-size: 10pt; line-height: 1.6; max-width: 600px;">
          A comprehensive corporate proposal for Al Nawras Steel Middle East FZC, delivering a high-converting website revamp, structured case-study content management system, quarterly newsletter hub, technical SEO/AEO architecture, and direct API synchronization with your custom Enterprise CRM.
        </p>

        <div class="cover-grid">
          <div class="cover-meta-item">
            <div class="cover-meta-label">Client Name</div>
            <div class="cover-meta-value">Al Nawras Steel Middle East FZC</div>
          </div>
          <div class="cover-meta-item">
            <div class="cover-meta-label">Operational Location</div>
            <div class="cover-meta-value">Hamriyah Free Zone, Sharjah & Dubai, United Arab Emirates</div>
          </div>
          <div class="cover-meta-item">
            <div class="cover-meta-label">Existing Website</div>
            <div class="cover-meta-value">https://www.alnawrassteel.me/</div>
          </div>
          <div class="cover-meta-item">
            <div class="cover-meta-label">Proposal Reference</div>
            <div class="cover-meta-value">AN-PROPOSAL-2026-V1</div>
          </div>
          <div class="cover-meta-item">
            <div class="cover-meta-label">Commercial Options</div>
            <div class="cover-meta-value">Option A: ₹1,00,000 INR | Option B (Recommended): ₹1,25,000 INR</div>
          </div>
        </div>
      </div>

      <div class="cover-footer">
        <div>CONFIDENTIAL & PROPRIETARY — AL NAWRAS STEEL ME</div>
        <div>DATE: AUGUST 2026 | VALIDITY: 15 DAYS</div>
      </div>
    </div>
  </div>

  <!-- PAGE 2: EXECUTIVE SUMMARY & CORPORATE CONTEXT -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Proposal Ref: AN-PROPOSAL-2026-V1</span>
      </div>

      <h1>1. Executive Summary & Corporate Rationale</h1>

      <p>
        <strong>Al Nawras Steel Middle East FZC ("Al Nawras Steel ME")</strong> is an established industrial leader operating from a 15,000 m² heavy steel fabrication plant in Hamriyah Free Zone, Sharjah, UAE. Operating since 1986, the company delivers certified fabrication and engineering solutions across key sectors, including Steel Structures, Marine Engineering, Oil & Gas, and Heavy Industrial Machine Manufacturing.
      </p>

      <p>
        To align Al Nawras Steel ME's digital presence with its position in the Middle East and international markets, this project delivers a <strong>comprehensive revamp and enhancement of the existing website</strong>. Rather than abandoning established assets, this engagement reviews, preserves, and builds upon the existing platform—radically improving UI/UX design, mobile responsiveness, sector-specific landing pages, structured case study management, quarterly newsletter distribution, staff LinkedIn content integration, technical SEO/AEO architecture, and direct API synchronization with the company's custom Enterprise CRM.
      </p>

      <div class="grid-2">
        <div class="card-stat">
          <div class="card-stat-value">15,000 m²</div>
          <div class="card-stat-label">Heavy Fabrication Plant</div>
        </div>
        <div class="card-stat">
          <div class="card-stat-value">38+ Years</div>
          <div class="card-stat-label">Engineering Excellence (Est. 1986)</div>
        </div>
        <div class="card-stat">
          <div class="card-stat-value">4 Sectors</div>
          <div class="card-stat-label">Steel, Marine, Oil & Gas, Industrial</div>
        </div>
        <div class="card-stat">
          <div class="card-stat-value">100% Sync</div>
          <div class="card-stat-label">Custom Enterprise CRM API</div>
        </div>
      </div>

      <h2>Primary Project Objectives</h2>
      <ul>
        <li><strong>Brand Authority & UI/UX Excellence:</strong> Transform the visual identity into a modern, premium B2B industrial website matching leading Dubai/UAE engineering conglomerates.</li>
        <li><strong>Sector-Specific Lead Conversion:</strong> Create targeted landing pages for Steel Structures, Marine Engineering, Oil & Gas, and Heavy Industrial Manufacturing.</li>
        <li><strong>Structured Case Study Storage:</strong> Convert simple project lists into a searchable, filterable Case Study Database ("store") with challenge, solution, outcome, and material specs.</li>
        <li><strong>Automated CRM Lead Pipeline:</strong> Ensure every single quote request, contact form, newsletter signup, and download dispatches directly into the client's custom Enterprise CRM via API.</li>
        <li><strong>Search & Answer Engine Discoverability:</strong> Modernize technical SEO and implement Schema.org JSON-LD for AI answer engines (ChatGPT, Perplexity, Gemini, Claude).</li>
      </ul>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 2 of 25</div>
    </div>
  </div>

  <!-- PAGE 3: PROJECT UNDERSTANDING & EXISTING WEBSITE REVAMP -->
  <div class="page">
    <div>
      <div class="running-header">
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

      <p>
        The implementation strategy reviews the existing website and preserves/reuses suitable:
      </p>
      <ul>
        <li>Existing approved copy, domain history, and brand authority.</li>
        <li>Indexed URL structures where appropriate to protect current SEO rankings.</li>
        <li>Existing facility photography, certification documents, and project information.</li>
        <li>Hosting and infrastructure where practical.</li>
      </ul>

      <h2>Key Areas of Enhancement</h2>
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

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 3 of 25</div>
    </div>
  </div>

  <!-- PAGE 4: MANDATORY CLIENT CLARIFICATIONS -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 3: Mandatory Clarifications</span>
      </div>

      <h1>3. Mandatory Client Clarifications</h1>

      <p>
        The following clarifications were explicitly provided by Al Nawras Steel ME and govern the technical and commercial boundaries of this proposal:
      </p>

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

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 4 of 25</div>
    </div>
  </div>

  <!-- PAGE 5: COMPLETE WEBSITE UI/UX REVAMP -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 4: UI/UX Redesign Scope</span>
      </div>

      <h1>4. Complete Website UI/UX Revamp</h1>

      <p>
        The visual redesign delivers a <strong>Premium Industrial Corporate</strong> aesthetic tailored for Dubai and GCC B2B clients, avoiding generic freelancer templates or neon/cyberpunk aesthetics.
      </p>

      <h2>Design System Foundations</h2>
      <ul>
        <li><strong>Color System:</strong> Deep Industrial Obsidian (#07090D), Charcoal Surface (#0F1218), Crisp White (#FFFFFF), Metallic Gray (#E2E8F0), and Al Nawras Red (#DC2626).</li>
        <li><strong>Typography System:</strong> Modern font hierarchy pairing Inter (body copy & UI labels) with JetBrains Mono (technical badges & metrics) and Outfit (bold section headers).</li>
        <li><strong>Component System:</strong> Standardized cards, primary/secondary buttons with arrow indicators, technical badges, modal dialogs, and alert banners.</li>
        <li><strong>Navigation Architecture:</strong> Dark topbar displaying ISO standards and contact details, paired with a white sticky navbar featuring mega-menu dropdowns for Industries and Services.</li>
        <li><strong>Mobile Responsiveness:</strong> Touch-friendly navigation drawer, optimized form inputs, stacked stat counters, and responsive image scaling across all devices.</li>
      </ul>

      <div class="callout-box">
        <div class="callout-title">VISUAL DIRECTION RULE</div>
        The design direction is based on modern industrial corporate benchmarks—creating a clean, authoritative visual identity focused on high conversion and corporate trust.
      </div>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 5 of 25</div>
    </div>
  </div>

  <!-- PAGE 6: HOMEPAGE REVAMP SPECIFICATION -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 5: Homepage Specification</span>
      </div>

      <h1>5. Homepage Architectural Specification</h1>

      <p>
        The homepage is structured into 8 conversion-focused sections:
      </p>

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

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 6 of 25</div>
    </div>
  </div>

  <!-- PAGE 7: INDUSTRY-SPECIFIC LANDING PAGES -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 6: Industry Landing Pages</span>
      </div>

      <h1>6. Industry-Specific Landing Pages</h1>

      <p>
        Dedicated landing pages engineered for the four major target sectors:
      </p>

      <div class="grid-2">
        <div class="callout-box">
          <div class="callout-title">1. STEEL STRUCTURES</div>
          Industrial plants, commercial frames, warehouses, pipe racks, and heavy structural steelwork built to international structural codes.
        </div>
        <div class="callout-box">
          <div class="callout-title">2. MARINE ENGINEERING</div>
          Shipyard fabrications, vessel structural components, offshore modules, and marine-grade protective coating solutions.
        </div>
        <div class="callout-box">
          <div class="callout-title">3. OIL & GAS</div>
          Substructure masts (PSL-1 spec), mud tank systems, high-pressure spools, subsea skids, and ASME compliant fabrications.
        </div>
        <div class="callout-box">
          <div class="callout-title">4. HEAVY INDUSTRIAL MACHINE MFG</div>
          Custom industrial machine frames, skid-mounted units, material handling structures, and heavy machinery components.
        </div>
      </div>

      <h2>Standard Industry Page Structure</h2>
      <ul>
        <li>Sector Video/Image Backdrop with high contrast title.</li>
        <li>Industry overview & technical compliance standards.</li>
        <li>Key sector challenges & engineering solutions.</li>
        <li>Capabilities, material specs, and QA procedures.</li>
        <li>Related projects, case studies & AEO FAQ section.</li>
        <li>Quote request call-to-action form.</li>
      </ul>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 7 of 25</div>
    </div>
  </div>

  <!-- PAGE 8: SERVICES & CAPABILITIES ARCHITECTURE -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 7: Services Catalog</span>
      </div>

      <h1>7. Services & Capabilities Architecture</h1>

      <p>
        Reorganized service catalog detailing technical fabrication capabilities:
      </p>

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

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 8 of 25</div>
    </div>
  </div>

  <!-- PAGE 9: PROJECTS TO CASE STUDY SYSTEM -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 8: Case Study System</span>
      </div>

      <h1>8. Case Study Storage & Management System</h1>

      <p>
        Transformation of static project listings into a structured Case Study Database ("store"):
      </p>

      <h2>Case Study Listing View</h2>
      <p>
        Filterable grid allowing visitors to explore projects by Industry, Service, and Category. Each project card displays the project title, featured image, sector tag, short description, location, and link to the full case study.
      </p>

      <h2>Individual Case Study Detail Page Structure</h2>
      <ul>
        <li><strong>Project Summary:</strong> Title, client location, sector tag, completion year.</li>
        <li><strong>Industrial Challenge:</strong> Technical constraints, structural requirements, and client objectives.</li>
        <li><strong>Engineering Solution:</strong> Fabrication methodology, material selection, and plant processes.</li>
        <li><strong>Delivered Outcomes:</strong> Material tonnage, NDT pass rates, delivery timelines, and safety records.</li>
        <li><strong>Media Gallery:</strong> High-resolution fabrication photos and video walk-throughs.</li>
        <li><strong>Conversion CTAs:</strong> Related services, related industries, and direct quote request form.</li>
      </ul>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 9 of 25</div>
    </div>
  </div>

  <!-- PAGE 10: FUTURE CASE STUDIES CMS -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 9: CMS & Case Study Management</span>
      </div>

      <h1>9. Future Case Studies CMS Specifications</h1>

      <p>
        The CMS allows non-technical staff to publish and manage future case studies without developer intervention:
      </p>

      <h2>CMS Case Study Management Features</h2>
      <ul>
        <li><strong>Full CRUD Operations:</strong> Create, edit, delete, draft, publish, unpublish, and feature projects.</li>
        <li><strong>Structured Schema Fields:</strong>
          <ul>
            <li>Title & URL Slug</li>
            <li>Industry Sector & Service Category</li>
            <li>Client Location & Completion Date</li>
            <li>Project Description & Excerpt</li>
            <li>Challenge, Solution & Outcome sections</li>
            <li>Featured Image & Photo Gallery URLs</li>
            <li>SEO Title & Meta Description Overrides</li>
          </ul>
        </li>
      </ul>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 10 of 25</div>
    </div>
  </div>

  <!-- PAGE 11: QUARTERLY NEWSLETTER SECTION -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 10: Newsletter Section</span>
      </div>

      <h1>10. Quarterly Newsletter & Insights Section</h1>

      <p>
        Dedicated publication hub for corporate quarterly newsletters and engineering reports:
      </p>

      <ul>
        <li><strong>Archive Display:</strong> Organized list of quarterly publications (e.g., Q1 2024 Newsletter).</li>
        <li><strong>Newsletter Card Structure:</strong> Title, quarter/date, executive excerpt, cover image, and PDF download button.</li>
        <li><strong>Lead Capture & Tracking:</strong> PDF download clicks trigger analytics events and optional lead capture forms synchronized with the CRM API.</li>
      </ul>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 11 of 25</div>
    </div>
  </div>

  <!-- PAGE 12: LINKEDIN STAFF CONTENT INTEGRATION -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 11: LinkedIn Integration</span>
      </div>

      <h1>11. LinkedIn Staff Content Integration</h1>

      <p>
        Corporate social proof widget displaying updates from Al Nawras Steel ME leadership and engineering teams:
      </p>

      <h2>Card Component Specs</h2>
      <ul>
        <li>Staff Name & Corporate Position</li>
        <li>Publication Date & Post Excerpt</li>
        <li>Post Thumbnail Image & Official LinkedIn Icon</li>
        <li>Direct View on LinkedIn external link</li>
      </ul>

      <div class="callout-box alert-important">
        <div class="callout-title">RELIABILITY RULE — CMS FALLBACK ARCHITECTURE</div>
        To prevent browser scraping failures, a CMS-managed LinkedIn Highlights system stores approved post excerpts in PostgreSQL. If the official LinkedIn API is configured, backend background workers refresh posts automatically.
      </div>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 12 of 25</div>
    </div>
  </div>

  <!-- PAGE 13: SEO REVAMP ARCHITECTURE -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 12: SEO Architecture</span>
      </div>

      <h1>12. Technical Search Engine Optimization (SEO)</h1>

      <p>
        Complete SEO overhaul engineered to maximize search engine indexing and domain authority:
      </p>

      <ul>
        <li><strong>Dynamic XML Sitemap:</strong> Auto-generated /sitemap.xml indexing all static, sector, service, and case study routes.</li>
        <li><strong>Automated robots.txt:</strong> Configured for search crawler access.</li>
        <li><strong>Meta Tags Management:</strong> Custom page titles and meta descriptions with CMS override support (PageSEO model).</li>
        <li><strong>Canonical Tags:</strong> Self-referencing canonical tags preventing duplicate content penalties.</li>
        <li><strong>Semantic HTML5:</strong> Clean heading hierarchy (h1 to h3), aria attributes, and descriptive image alt tags.</li>
        <li><strong>Custom 404 Page:</strong> Branded error page guiding lost visitors back to primary pages.</li>
      </ul>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 13 of 25</div>
    </div>
  </div>

  <!-- PAGE 14: ANSWER ENGINE OPTIMIZATION (AEO) -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 13: AEO Architecture</span>
      </div>

      <h1>13. Answer Engine Optimization (AEO)</h1>

      <p>
        Architected for AI search engines (ChatGPT, Google Gemini, Perplexity, Claude):
      </p>

      <h2>Schema.org JSON-LD Implementations</h2>
      <ul>
        <li><strong>Organization Schema:</strong> Al Nawras Steel ME corporate identity, Sharjah plant location, ISO credentials, and contact endpoints.</li>
        <li><strong>Service Schema:</strong> Fabrication processes, steel grades, plant capacities, and NDT compliance specifications.</li>
        <li><strong>FAQPage Schema:</strong> Structured Q&A blocks across industry landing pages answering common procurement queries.</li>
        <li><strong>BreadcrumbList Schema:</strong> Site hierarchy taxonomy for search engine crawlers.</li>
      </ul>

      <div class="callout-box">
        <div class="callout-title">DISCLAIMER</div>
        Implementation optimizes discoverability for answer engines; search engines do not guarantee fixed position rankings.
      </div>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 14 of 25</div>
    </div>
  </div>

  <!-- PAGE 15: GA4, GSC & LINKEDIN INSIGHT TAG -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 14: Analytics & Tracking</span>
      </div>

      <h1>14. Analytics & Tracking Integration</h1>

      <h2>1. Google Analytics 4 (GA4)</h2>
      <p>
        Event-driven measurement tracking key user interactions:
      </p>
      <ul>
        <li>Pageviews & session duration per industry sector</li>
        <li>Request a Quote form submissions & modal views</li>
        <li>Quarterly newsletter PDF downloads</li>
        <li>Phone and email contact clicks</li>
      </ul>

      <h2>2. Google Search Console (GSC)</h2>
      <p>Site verification, XML sitemap submission, indexing monitoring, and search query reporting.</p>

      <h2>3. LinkedIn Insight Tag</h2>
      <p>Global partner script injection tracking B2B conversion actions (Request a Quote submissions, contact inquiries).</p>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 15 of 25</div>
    </div>
  </div>

  <!-- PAGE 16: ENTERPRISE CRM API INTEGRATION -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 15: Enterprise CRM API</span>
      </div>

      <h1>15. Enterprise CRM API Integration Specification</h1>

      <p>
        Decoupled lead ingestion pipeline ensuring <strong>zero lead loss</strong>:
      </p>

      <div class="diagram-box">
[ Visitor Submission ] 
         │
         ▼
[ Client-Side Honeypot & Validation ]
         │
         ▼
[ Next.js API Route /api/lead ] ──(1) Write to DB (Lead PENDING)──► [ PostgreSQL Database ]
         │
         ▼
[ CRM Adapter Proxy ]
         │
         ▼
[ External Enterprise CRM API ] ──(2) Success: Update DB (Lead SYNCED)
         │
         └──(3) Temporary Failure: DB (Lead FAILED, Retry Queue Worker)
      </div>

      <h2>Persistence-First Rule</h2>
      <p>
        Every lead submission is immediately saved to PostgreSQL with status PENDING before any external network call. Form success never depends on email delivery.
      </p>

      <h2>Retry Queue Worker & Audit Logging</h2>
      <p>
        Automatic background worker (processLeadQueue) attempts re-syncing failed leads up to 5 times. CRMSyncLog table records exact request JSON, endpoint HTTP status, and response bodies for auditability.
      </p>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 16 of 25</div>
    </div>
  </div>

  <!-- PAGE 17: CRM-CONNECTED FORMS & REQUEST A QUOTE -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 16: Request a Quote Engine</span>
      </div>

      <h1>16. Universal Lead Capture & Quote Engine</h1>

      <p>
        All lead forms map directly into the Enterprise CRM API:
      </p>

      <h2>Lead Capture Touchpoints</h2>
      <ul>
        <li>Request a Quote Multi-Step Modal & Standalone Page (/request-a-quote)</li>
        <li>General Contact Form (/contact)</li>
        <li>Quarterly Newsletter Subscription Box</li>
        <li>Gated Technical Document & PDF Download Forms</li>
      </ul>

      <h2>Data Fields Mapped to CRM API</h2>
      <ul>
        <li>First Name, Last Name, Email, Phone Number</li>
        <li>Company Name, Job Title</li>
        <li>Industry Sector (Steel, Marine, Oil & Gas, Heavy Industrial)</li>
        <li>Service Required & Product Interest</li>
        <li>Message / Technical Requirements</li>
        <li>UTM Campaign Parameters (utm_source, utm_medium, utm_campaign)</li>
      </ul>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 17 of 25</div>
    </div>
  </div>

  <!-- PAGE 18: CMS / ADMIN CONTROL PLATFORM -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 17: CMS / Admin Control</span>
      </div>

      <h1>17. Administration & Content Control Platform (/admin)</h1>

      <p>
        Secure administrative portal for authorized Al Nawras Steel ME staff:
      </p>

      <h2>Admin Control Modules</h2>
      <ul>
        <li><strong>Lead Management Queue:</strong> View incoming leads, filter by status (PENDING, SYNCED, FAILED), and trigger manual CRM re-syncs.</li>
        <li><strong>CRM Health & Sync Audit Logs:</strong> Inspect detailed HTTP response logs and payload records.</li>
        <li><strong>Media Library:</strong> Drag-and-drop asset manager with image URL generator.</li>
        <li><strong>Case Studies & Projects Editor:</strong> Full CRUD management of projects catalogue.</li>
        <li><strong>Newsletter & Insights Manager:</strong> Publish quarterly newsletter entries and PDF downloads.</li>
        <li><strong>LinkedIn Highlights Editor:</strong> Manage team posts and excerpts.</li>
        <li><strong>SEO Manager:</strong> Override page titles and meta descriptions.</li>
      </ul>

      <h2>Role-Based Access Control (RBAC)</h2>
      <p>Support for SUPER_ADMIN, CONTENT_MANAGER, LEAD_MANAGER, SALES, and SEO_MANAGER roles.</p>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 18 of 25</div>
    </div>
  </div>

  <!-- PAGE 19: RESPONSIVE DESIGN, ACCESSIBILITY & PERFORMANCE -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 18: Performance & Quality</span>
      </div>

      <h1>18. Responsive Design, Performance & Accessibility</h1>

      <h2>1. Responsive Design</h2>
      <p>Tested across Desktop (1920px+), Laptops (1366px), Tablets (768px), and Mobile Devices (375px+).</p>

      <h2>2. Performance Budgets</h2>
      <ul>
        <li>Optimized WebP image format rendering.</li>
        <li>Low JavaScript payload (<90 kB shared JS bundle).</li>
        <li>Font subsetting and dynamic component code splitting.</li>
      </ul>

      <h2>3. Accessibility Standards</h2>
      <p>WCAG compliant contrast ratios, keyboard navigation, focus states, and aria labels.</p>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 19 of 25</div>
    </div>
  </div>

  <!-- PAGE 20: QA, TESTING & DEPLOYMENT PROTOCOL -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 19: QA & Deployment</span>
      </div>

      <h1>19. Quality Assurance & Deployment Protocol</h1>

      <h2>QA Testing Matrix</h2>
      <ul>
        <li><strong>Functional Testing:</strong> Form submission smoke tests, CRM sync verification, link checks.</li>
        <li><strong>Cross-Browser Testing:</strong> Chrome, Safari, Edge, Mobile Safari, Android Chrome.</li>
        <li><strong>Security Audit:</strong> Server-side API key protection, bcrypt password hashing, honeypot validation.</li>
      </ul>

      <h2>Production Deployment Protocol</h2>
      <p>Next.js production build verification, environment variable check, DNS mapping, SSL installation, and production domain launch on alnawrassteel.me.</p>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 20 of 25</div>
    </div>
  </div>

  <!-- PAGE 21: 7-WEEK PROJECT TIMELINE -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 20: Project Timeline</span>
      </div>

      <h1>20. 7-Week Project Timeline & Schedule</h1>

      <table>
        <thead>
          <tr>
            <th>Phase</th>
            <th>Timeline</th>
            <th>Key Deliverables & Activities</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Week 1</strong></td>
            <td>Discovery & Audit</td>
            <td>Technical audit, URL mapping, content architecture, CRM API schema alignment, UI/UX wireframes.</td>
          </tr>
          <tr>
            <td><strong>Week 2</strong></td>
            <td>Design System & Prototypes</td>
            <td>Component design system, typography, color tokens, homepage layout approval.</td>
          </tr>
          <tr>
            <td><strong>Week 3</strong></td>
            <td>Frontend Revamp</td>
            <td>Next.js 14 App Router setup, homepage implementation, header/footer, mobile drawer.</td>
          </tr>
          <tr>
            <td><strong>Week 4</strong></td>
            <td>Industries & Case Studies</td>
            <td>4 sector landing pages, service catalog, case study listing & detail templates.</td>
          </tr>
          <tr>
            <td><strong>Week 5</strong></td>
            <td>Newsletter & Admin CMS</td>
            <td>Quarterly newsletter hub, LinkedIn highlights widget, admin shell (/admin), Media Library CRUD.</td>
          </tr>
          <tr>
            <td><strong>Week 6</strong></td>
            <td>CRM API & SEO/AEO</td>
            <td>Enterprise CRM API proxy, retry queue logging, GA4 tracking, GSC submission, Schema.org JSON-LD.</td>
          </tr>
          <tr>
            <td><strong>Week 7</strong></td>
            <td>QA, UAT & Launch</td>
            <td>Cross-browser testing, CRM lead smoke test, performance optimization, UAT approval, production launch.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 21 of 25</div>
    </div>
  </div>

  <!-- PAGE 22: COMMERCIAL PRICING OPTIONS -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 21: Commercial Options</span>
      </div>

      <h1>21. Commercial Investment Options</h1>

      <p>
        Two commercial options are presented for Al Nawras Steel ME review:
      </p>

      <div class="callout-box">
        <div class="callout-title">OPTION A — CLIENT PROVIDES CONTENT & ASSETS</div>
        <div style="font-size: 14pt; font-weight: 800; color: #0F172A; margin: 4px 0;">₹1,00,000 INR (One Lakh Indian Rupees)</div>
        <p style="margin-bottom:0;">
          Al Nawras Steel ME provides all finalized copy, industry texts, service details, project descriptions, high-res photos, and corporate material. Developer executes UI/UX redesign, frontend development, CMS setup, CRM API integration, SEO/AEO, analytics, QA, and deployment.
        </p>
      </div>

      <div class="callout-box alert-important">
        <div class="callout-title"><span class="badge-inline badge-recommended">RECOMMENDED</span> OPTION B — CONTENT STRUCTURING & PREPARATION INCLUDED</div>
        <div style="font-size: 16pt; font-weight: 900; color: #DC2626; margin: 4px 0;">₹1,25,000 INR (One Lakh Twenty-Five Thousand Indian Rupees)</div>
        <p style="margin-bottom:0;">
          Includes everything in Option A <strong>PLUS</strong> comprehensive review of existing website content, content structuring and rewriting for sector landing pages, case study organization, newsletter formatting, content migration assistance, and professional presentation formatting.
        </p>
      </div>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 22 of 25</div>
    </div>
  </div>

  <!-- PAGE 23: OPTION B ITEMIZED BREAKDOWN -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 22: Cost Breakdown</span>
      </div>

      <h1>22. Itemized Cost Breakdown (Option B)</h1>

      <p>
        Detailed itemized cost breakdown for <strong>Recommended Option B (₹1,25,000 INR)</strong>:
      </p>

      <table>
        <thead>
          <tr>
            <th>Item Deliverable</th>
            <th>Scope Description</th>
            <th>Investment (INR)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>01. UI/UX Redesign & Design System</strong></td>
            <td>Industrial corporate visual redesign, typography system, color tokens, component library, responsive navigation.</td>
            <td>₹25,000</td>
          </tr>
          <tr>
            <td><strong>02. Existing Website Frontend Revamp</strong></td>
            <td>Next.js 14 App Router migration, homepage layout revamp, stats bar, about section, pre-footer banner.</td>
            <td>₹28,000</td>
          </tr>
          <tr>
            <td><strong>03. Industry & Service Pages</strong></td>
            <td>4 sector landing pages (Steel, Marine, Oil & Gas, Heavy Industrial) + 12 service catalog pages.</td>
            <td>₹12,000</td>
          </tr>
          <tr>
            <td><strong>04. Case Study Management System</strong></td>
            <td>Projects database, case study listing, detail page architecture, challenge/solution/outcome structure, CMS editor.</td>
            <td>₹10,000</td>
          </tr>
          <tr>
            <td><strong>05. Newsletter, Insights & LinkedIn</strong></td>
            <td>Quarterly newsletter archive, PDF download tracking, insights hub, CMS-managed LinkedIn highlights.</td>
            <td>₹6,000</td>
          </tr>
          <tr>
            <td><strong>06. Enterprise CRM API Integration</strong></td>
            <td>Decoupled CRM API proxy, PostgreSQL lead queue (PENDING/SYNCED/FAILED), automated retry worker, audit log.</td>
            <td>₹12,000</td>
          </tr>
          <tr>
            <td><strong>07. Analytics & Tracking Setup</strong></td>
            <td>Google Analytics 4 event tracking, Google Search Console verification, LinkedIn Insight Tag partner integration.</td>
            <td>₹6,000</td>
          </tr>
          <tr>
            <td><strong>08. Technical SEO & AEO Architecture</strong></td>
            <td>Dynamic sitemap generator, robots.txt, canonical URLs, meta tags manager, Schema.org JSON-LD structured data.</td>
            <td>₹9,000</td>
          </tr>
          <tr>
            <td><strong>09. Responsive, Accessibility & Performance</strong></td>
            <td>Core Web Vitals optimization, image compression, keyboard accessibility, semantic HTML, cross-device testing.</td>
            <td>₹5,000</td>
          </tr>
          <tr>
            <td><strong>10. QA, Deployment & Launch Support</strong></td>
            <td>End-to-end quotation smoke testing, security audit, server setup, SSL configuration, 30-day post-launch warranty.</td>
            <td>₹12,000</td>
          </tr>
          <tr class="total-row">
            <td colspan="2"><strong>TOTAL COMMERCIAL INVESTMENT (RECOMMENDED PACKAGE B)</strong></td>
            <td><strong>₹1,25,000 INR</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 23 of 25</div>
    </div>
  </div>

  <!-- PAGE 24: PAYMENT SCHEDULE & RESPONSIBILITIES -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 23: Terms & Payment</span>
      </div>

      <h1>23. Payment Schedule & Client Responsibilities</h1>

      <h2>Payment Milestone Breakdown (Option B — ₹1,25,000 INR)</h2>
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
          <tr>
            <td><strong>Milestone 1</strong></td>
            <td>Project Commencement & Contract Signing</td>
            <td><strong>40%</strong></td>
            <td><strong>₹50,000</strong></td>
          </tr>
          <tr>
            <td><strong>Milestone 2</strong></td>
            <td>UI/UX Design System Approval & Core Frontend Build</td>
            <td><strong>30%</strong></td>
            <td><strong>₹37,500</strong></td>
          </tr>
          <tr>
            <td><strong>Milestone 3</strong></td>
            <td>Feature Completion (CMS, Sector Pages, CRM Integration) & UAT</td>
            <td><strong>20%</strong></td>
            <td><strong>₹25,000</strong></td>
          </tr>
          <tr>
            <td><strong>Milestone 4</strong></td>
            <td>Final QA, Production Deployment & Client Sign-Off</td>
            <td><strong>10%</strong></td>
            <td><strong>₹12,500</strong></td>
          </tr>
        </tbody>
      </table>

      <h2>Client Responsibilities</h2>
      <ul>
        <li>Domain DNS and web hosting server access credentials.</li>
        <li>Enterprise CRM API endpoint documentation, API tokens, and request JSON schemas.</li>
        <li>GA4 Property ID, Google Search Console verification token, and LinkedIn Partner ID.</li>
        <li>Approved logos, high-resolution facility images, newsletter PDFs, and staff LinkedIn links.</li>
        <li>Timely milestone review and written sign-off within 3 business days.</li>
      </ul>
    </div>

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 24 of 25</div>
    </div>
  </div>

  <!-- PAGE 25: EXCLUSIONS, SUPPORT & SIGN-OFF -->
  <div class="page">
    <div>
      <div class="running-header">
        <span class="brand-title">Al Nawras Steel ME</span>
        <span>Section 24: Terms & Sign-Off</span>
      </div>

      <h1>24. Assumptions, Exclusions & Formal Sign-Off</h1>

      <h2>Explicit Scope Exclusions</h2>
      <ul>
        <li>Web domain purchase or third-party web server hosting fees.</li>
        <li>Internal development or modification of the client's custom Enterprise CRM software.</li>
        <li>Third-party API subscription fees or paid SaaS services.</li>
        <li>Professional photography, video shooting, or multi-language translation services.</li>
        <li>E-commerce online shopping cart or payment gateway integration.</li>
      </ul>

      <h2>Change Policy & Warranty</h2>
      <p>
        Additional features outside agreed scope will be quoted via formal Change Request. Includes <strong>30 days of complimentary post-launch technical warranty</strong> for code bug fixes. Proposal valid for 15 days from issue date.
      </p>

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

    <div class="running-footer">
      <div>Al Nawras Steel ME — Technical & Commercial Proposal</div>
      <div>Page 25 of 25</div>
    </div>
  </div>

</body>
</html>
  `;

  const pdfPath = path.join(process.cwd(), 'AL_NAWRAS_STEEL_QUOTATION_AND_PROPOSAL.pdf');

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
        top: '12mm',
        bottom: '12mm',
        left: '12mm',
        right: '12mm'
      }
    });

    await browser.close();
    console.log(`PDF successfully generated at: ${pdfPath}`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    process.exit(1);
  }
};

generateProposalPDF();
