const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Al Nawras Steel ME — Technical & Commercial Project Proposal</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap');

    @page {
      size: A4 portrait;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      margin: 0;
      padding: 0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: #07090D;
      color: #1E293B;
      font-size: 10pt;
      line-height: 1.55;
    }

    /* Page Container */
    .page {
      width: 210mm;
      height: 297mm;
      padding: 22mm 20mm 20mm 20mm;
      position: relative;
      background: #FFFFFF;
      page-break-after: always;
      break-after: page;
      overflow: hidden;
    }

    /* Dark Page Theme for Cover & Closing */
    .page-dark {
      background: #07090D !important;
      color: #FFFFFF !important;
    }

    /* Running Header & Footer */
    .page-header {
      position: absolute;
      top: 10mm;
      left: 20mm;
      right: 20mm;
      height: 9mm;
      border-bottom: 1.5px solid #E2E8F0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      font-weight: 700;
      color: #64748B;
      text-transform: uppercase;
      letter-spacing: 0.6px;
    }

    .page-header .brand {
      color: #DC2626;
      font-weight: 800;
    }

    .page-footer {
      position: absolute;
      bottom: 10mm;
      left: 20mm;
      right: 20mm;
      height: 9mm;
      border-top: 1px solid #E2E8F0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      color: #94A3B8;
    }

    .page-footer .confidential {
      font-weight: 700;
      color: #475569;
    }

    /* Section Titles */
    .section-title {
      font-family: 'Space Grotesk', 'JetBrains Mono', monospace;
      font-size: 15pt;
      font-weight: 700;
      color: #0F172A;
      text-transform: uppercase;
      letter-spacing: -0.3px;
      margin-top: 0;
      margin-bottom: 4mm;
      padding-bottom: 2mm;
      border-bottom: 2.5px solid #DC2626;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .section-num {
      color: #DC2626;
      font-weight: 800;
    }

    .subsection-title {
      font-family: 'Space Grotesk', 'JetBrains Mono', monospace;
      font-size: 10.5pt;
      font-weight: 700;
      color: #0F172A;
      margin-top: 4.5mm;
      margin-bottom: 2.5mm;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      display: flex;
      align-items: center;
      gap: 2mm;
    }

    .subsection-title::before {
      content: '';
      display: inline-block;
      width: 3px;
      height: 12px;
      background: #DC2626;
      border-radius: 1px;
    }

    p {
      margin-top: 0;
      margin-bottom: 3mm;
      color: #334155;
      font-size: 9.5pt;
    }

    /* Callout & Feature Boxes */
    .box-info {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-left: 4px solid #0EA5E9;
      border-radius: 4px;
      padding: 3.5mm 4mm;
      margin-bottom: 4mm;
      font-size: 9pt;
      color: #0369A1;
    }

    .box-warning {
      background: #FEF2F2;
      border: 1px solid #FEE2E2;
      border-left: 4px solid #DC2626;
      border-radius: 4px;
      padding: 3.5mm 4mm;
      margin-bottom: 4mm;
      font-size: 9pt;
      color: #7F1D1D;
    }

    .box-dark {
      background: #0F172A;
      border: 1px solid #1E293B;
      border-radius: 6px;
      padding: 4.5mm;
      color: #F8FAFC;
      margin-bottom: 4mm;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .box-recommended {
      background: linear-gradient(135deg, #FFF1F2 0%, #FEF2F2 100%);
      border: 1.5px solid #F43F5E;
      border-left: 5px solid #DC2626;
      border-radius: 6px;
      padding: 5mm;
      margin-bottom: 5mm;
      box-shadow: 0 4px 12px rgba(220, 38, 38, 0.08);
    }

    /* Layout Grids */
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4mm;
      margin-bottom: 4mm;
    }

    .grid-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 4mm;
      margin-bottom: 4mm;
    }

    .card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      padding: 4mm;
      box-shadow: 0 1px 3px rgba(0,0,0,0.02);
    }

    .card-title {
      font-family: 'Space Grotesk', 'JetBrains Mono', monospace;
      font-size: 9.5pt;
      font-weight: 700;
      color: #0F172A;
      margin-bottom: 1.5mm;
      text-transform: uppercase;
    }

    .card-desc {
      font-size: 8.5pt;
      color: #475569;
      margin: 0;
    }

    /* Tables */
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 4mm;
      font-size: 8.5pt;
    }

    th {
      background: #0F172A;
      color: #FFFFFF;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      text-align: left;
      padding: 3mm;
      text-transform: uppercase;
      font-size: 7.5pt;
      letter-spacing: 0.5px;
      border: 1px solid #0F172A;
    }

    td {
      padding: 2.5mm 3mm;
      border: 1px solid #E2E8F0;
      color: #334155;
      vertical-align: top;
    }

    tr:nth-child(even) td {
      background: #F8FAFC;
    }

    .table-accent th {
      background: #DC2626;
      border-color: #DC2626;
    }

    /* Badges */
    .badge {
      display: inline-block;
      font-family: 'JetBrains Mono', monospace;
      font-size: 7pt;
      font-weight: 700;
      padding: 1.5px 6px;
      border-radius: 3px;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }

    .badge-red {
      background: #FEE2E2;
      color: #DC2626;
      border: 1px solid #FCA5A5;
    }

    .badge-dark {
      background: #0F172A;
      color: #FFFFFF;
    }

    /* Code Blocks */
    pre {
      background: #0F172A;
      color: #38BDF8;
      font-family: 'JetBrains Mono', monospace;
      font-size: 8pt;
      padding: 3.5mm;
      border-radius: 5px;
      border: 1px solid #1E293B;
      overflow: hidden;
      margin-top: 0;
      margin-bottom: 3.5mm;
      line-height: 1.45;
    }

    ul {
      margin-top: 0;
      margin-bottom: 3mm;
      padding-left: 5mm;
      font-size: 9pt;
      color: #334155;
    }

    li {
      margin-bottom: 1.5mm;
    }
  </style>
</head>
<body>

  <!-- PAGE 01: COVER PAGE -->
  <div class="page page-dark" style="display: flex; flex-direction: column; justify-content: space-between; padding: 25mm 20mm 20mm 20mm;">
    <div>
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #1E293B; padding-bottom: 5mm;">
        <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 15pt; font-weight: 800; letter-spacing: -0.5px;">
          <span style="background: #DC2626; color: #FFFFFF; padding: 3px 8px; border-radius: 3px; margin-right: 6px;">AN</span>
          AL NAWRAS STEEL <span style="color: #DC2626;">ME</span>
        </div>
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 8pt; color: #94A3B8; text-transform: uppercase; letter-spacing: 1px;">
          SHARJAH — DUBAI — UAE
        </div>
      </div>

      <div style="margin-top: 26mm;">
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 9.5pt; font-weight: 700; color: #DC2626; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4mm;">
          // TECHNICAL & COMMERCIAL PROJECT PROPOSAL
        </div>
        <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 26pt; font-weight: 900; line-height: 1.15; color: #FFFFFF; text-transform: uppercase; margin-bottom: 6mm;">
          EXISTING WEBSITE REVAMP,<br/>
          <span style="color: #DC2626;">ENTERPRISE CMS</span> & CUSTOM<br/>
          <span style="color: #94A3B8;">CRM API INTEGRATION</span>
        </div>
        <div style="font-size: 10.5pt; color: #94A3B8; max-width: 600px; line-height: 1.6;">
          A comprehensive corporate proposal for Al Nawras Steel Middle East FZC, delivering a high-converting web presence, structured case studies system, technical SEO/AEO, and real-time Enterprise CRM synchronization.
        </div>
      </div>
    </div>

    <div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; background: #0F172A; border: 1px solid #1E293B; border-left: 5px solid #DC2626; border-radius: 6px; padding: 6mm; margin-bottom: 10mm; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
        <div>
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; color: #64748B; text-transform: uppercase; margin-bottom: 1.5mm;">CLIENT ORGANISATION</div>
          <div style="font-weight: 700; font-size: 10.5pt; color: #FFFFFF;">Al Nawras Steel Middle East FZC</div>
          <div style="font-size: 8.5pt; color: #94A3B8; margin-top: 0.5mm;">Hamriyah Free Zone, Sharjah, UAE</div>
          <div style="font-size: 8.5pt; color: #DC2626; font-family: 'JetBrains Mono', monospace; margin-top: 1.5mm; font-weight: 700;">www.alnawrassteel.me</div>
        </div>
        <div>
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; color: #64748B; text-transform: uppercase; margin-bottom: 1.5mm;">DOCUMENT CONTROL</div>
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 9.5pt; font-weight: 700; color: #FFFFFF;">REF: AN-PROPOSAL-2026-V1</div>
          <div style="font-size: 8.5pt; color: #94A3B8; margin-top: 0.5mm;">Date: August 2026</div>
          <div style="font-size: 8.5pt; color: #22C55E; font-weight: 700; margin-top: 1.5mm;">Quotation Validity: 15 Days</div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #1E293B; padding-top: 4mm; font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; color: #64748B;">
        <div>CONFIDENTIAL — FOR AL NAWRAS STEEL ME INTERNAL REVIEW ONLY</div>
        <div>PAGE 01 OF 27</div>
      </div>
    </div>
  </div>

  <!-- PAGE 02: EXECUTIVE SUMMARY -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 01</span>
    </div>

    <div class="section-title">
      <span>01. EXECUTIVE SUMMARY</span>
      <span style="font-size: 8.5pt; color: #64748B;">REF: AN-PROPOSAL-2026-V1</span>
    </div>

    <p><strong>Al Nawras Steel Middle East FZC</strong> ("Al Nawras Steel ME") is an established industrial engineering and steel fabrication leader operating from a <strong>15,000 m² heavy manufacturing facility</strong> in Hamriyah Free Zone, Sharjah, UAE. Operating continuously since 1986, the company holds ISO 9001, ISO 14001, and ISO 45001 certifications, delivering high-spec structural, marine, and oilfield fabrication across the GCC and international markets.</p>

    <div class="box-dark">
      <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 10pt; font-weight: 700; color: #DC2626; margin-bottom: 1.5mm; text-transform: uppercase;">
        PROPOSAL OBJECTIVE
      </div>
      <div style="font-size: 9pt; color: #E2E8F0; line-height: 1.55;">
        To deliver a complete technical, aesthetic, and architectural revamp of the existing Al Nawras Steel ME website. This proposal establishes a modern digital presence, deploys an enterprise case-study CMS, executes advanced SEO/AEO, and establishes real-time lead ingestion into the company's custom Enterprise CRM via REST API.
      </div>
    </div>

    <div class="subsection-title">KEY FACILITY & CAPABILITY HIGHLIGHTS</div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">15,000 m² HFZ Plant</div>
        <div class="card-desc">Heavy fabrication shop, overhead gantry cranes, grit blasting booth, and industrial painting shop in Sharjah.</div>
      </div>
      <div class="card">
        <div class="card-title">Triple ISO Certified</div>
        <div class="card-desc">Certified QMS for ISO 9001 (Quality), ISO 14001 (Environment), and ISO 45001 (Occupational Health & Safety).</div>
      </div>
      <div class="card">
        <div class="card-title">38+ Years Heritage</div>
        <div class="card-desc">Continuous operation since 1986, supporting tier-1 contractors, shipyard operators, and energy companies.</div>
      </div>
      <div class="card">
        <div class="card-title">API / PSL-1 Compliance</div>
        <div class="card-desc">Specialized manufacturing of oilfield substructure masts, mud tanks, and high-pressure pipe spools.</div>
      </div>
    </div>

    <div class="subsection-title">CORE REVAMP DELIVERABLES SUMMARY</div>
    <ul>
      <li><strong>Website UI/UX Revamp</strong>: Premium industrial corporate aesthetic with dark charcoal (<code>#07090D</code>), crisp white containers, and Al Nawras red accents.</li>
      <li><strong>Sector Landing Pages</strong>: Industry-specific hubs for Steel Structures, Marine Engineering, Oil & Gas, and Heavy Industrial Machinery.</li>
      <li><strong>Case Study System</strong>: Re-architecting static project listings into a structured case study content database with CMS editor.</li>
      <li><strong>Enterprise CRM API Sync</strong>: Direct server-side API integration connecting every lead form, newsletter signup, and quote request into the client's custom CRM.</li>
      <li><strong>SEO & Answer Engine Optimization (AEO)</strong>: Schema.org structured data, dynamic XML sitemaps, and AI search discoverability.</li>
    </ul>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 02 OF 27</span>
    </div>
  </div>

  <!-- PAGE 03: CLIENT INFORMATION -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 02</span>
    </div>

    <div class="section-title">
      <span>02. CLIENT INFORMATION & PROFILE</span>
      <span style="font-size: 8.5pt; color: #64748B;">BACKGROUND & ALIGNMENT</span>
    </div>

    <p>This proposal is prepared specifically for the management and technical team of Al Nawras Steel Middle East FZC. The primary reference for all work is the company's active website at <code>https://www.alnawrassteel.me/</code>.</p>

    <div class="card" style="margin-bottom: 4mm;">
      <table style="margin: 0;">
        <tr>
          <td style="width: 35%; font-weight: 700; background: #F8FAFC;">Legal Company Name</td>
          <td>Al Nawras Steel Middle East FZC</td>
        </tr>
        <tr>
          <td style="font-weight: 700; background: #F8FAFC;">Main Manufacturing Facility</td>
          <td>Plot 1L-28, 29, Hamriyah Free Zone, Sharjah, United Arab Emirates</td>
        </tr>
        <tr>
          <td style="font-weight: 700; background: #F8FAFC;">Regional Office</td>
          <td>Dubai, United Arab Emirates</td>
        </tr>
        <tr>
          <td style="font-weight: 700; background: #F8FAFC;">Current Primary Domain</td>
          <td><a href="https://www.alnawrassteel.me/" style="color: #DC2626; text-decoration: none; font-weight: 700;">https://www.alnawrassteel.me/</a></td>
        </tr>
        <tr>
          <td style="font-weight: 700; background: #F8FAFC;">Quality Certifications</td>
          <td>ISO 9001:2015 | ISO 14001:2015 | ISO 45001:2018</td>
        </tr>
        <tr>
          <td style="font-weight: 700; background: #F8FAFC;">Established Year</td>
          <td>1986 (38+ Years Industrial Operations)</td>
        </tr>
      </table>
    </div>

    <div class="subsection-title">PRIMARY TARGET SECTORS & FABRICATION SCOPE</div>
    <p>The revamped platform will explicitly highlight four core industrial pillars:</p>

    <div class="grid-2">
      <div class="card" style="border-left: 3.5px solid #DC2626;">
        <div class="card-title">1. Steel Structures</div>
        <div class="card-desc">Industrial warehouses, high-rise structural steelwork, pipe racks, commercial steel framing, and heavy roof trusses.</div>
      </div>
      <div class="card" style="border-left: 3.5px solid #DC2626;">
        <div class="card-title">2. Marine Engineering</div>
        <div class="card-desc">Shipyard structural repair, barge fabrication, deck equipment, gangways, and offshore vessel structural modifications.</div>
      </div>
      <div class="card" style="border-left: 3.5px solid #DC2626;">
        <div class="card-title">3. Oil & Gas</div>
        <div class="card-desc">Substructure masts (PSL-1 spec), mud tank systems, high-pressure spools, skid packages, and offshore platform components.</div>
      </div>
      <div class="card" style="border-left: 3.5px solid #DC2626;">
        <div class="card-title">4. Heavy Machine Manufacturing</div>
        <div class="card-desc">Custom machine frames, industrial processing skids, heavy equipment housings, and specialized pressure vessels.</div>
      </div>
    </div>

    <div class="box-info">
      <strong>Corporate Integrity Note:</strong> In accordance with client guidelines, all numbers, facility dimensions, certifications, and historical data used in the project are derived strictly from approved Al Nawras Steel ME records.
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 03 OF 27</span>
    </div>
  </div>

  <!-- PAGE 04: MANDATORY CLARIFICATIONS -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 03</span>
    </div>

    <div class="section-title">
      <span>03. MANDATORY CLIENT CLARIFICATIONS</span>
      <span style="font-size: 8.5pt; color: #64748B;">SCOPE BOUNDARIES</span>
    </div>

    <p>The technical architecture and commercial terms of this proposal strictly incorporate four mandatory client clarifications:</p>

    <div class="box-dark" style="margin-bottom: 3.5mm;">
      <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 9.5pt; font-weight: 700; color: #DC2626; margin-bottom: 1mm;">
        CLARIFICATION 1: CUSTOM ENTERPRISE CRM WITH API ACCESS
      </div>
      <p style="color: #E2E8F0; margin: 0; font-size: 8.5pt;">
        <strong>Client Direction:</strong> The client operates a custom-built Enterprise CRM with API access.<br/>
        <strong>Scope Boundary:</strong> The developer is <em>not</em> building a new CRM. The scope is strictly establishing server-side API integration connecting website lead capture forms to the client's custom CRM API endpoints.
      </p>
    </div>

    <div class="box-dark" style="margin-bottom: 3.5mm;">
      <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 9.5pt; font-weight: 700; color: #DC2626; margin-bottom: 1mm;">
        CLARIFICATION 2: "STORE" = CASE STUDY & PROJECT MANAGEMENT
      </div>
      <p style="color: #E2E8F0; margin: 0; font-size: 8.5pt;">
        <strong>Client Direction:</strong> The term "store" refers strictly to structured storage and management for projects and case studies.<br/>
        <strong>Scope Boundary:</strong> E-commerce functionality (shopping cart, online checkout, payment gateways, product purchasing) is <strong>100% excluded</strong>. The scope is a structured case study database and CMS upload system.
      </p>
    </div>

    <div class="box-dark" style="margin-bottom: 3.5mm;">
      <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 9.5pt; font-weight: 700; color: #DC2626; margin-bottom: 1mm;">
        CLARIFICATION 3: EXISTING WEBSITE REVAMP (NOT GROUND-UP BUILD)
      </div>
      <p style="color: #E2E8F0; margin: 0; font-size: 8.5pt;">
        <strong>Client Direction:</strong> Keep the existing website and revamp it rather than creating an unlinked website from scratch.<br/>
        <strong>Scope Boundary:</strong> Existing copy, domain authority, indexed URLs, structural information, and corporate assets will be reviewed, preserved, and upgraded within a modern technical framework.
      </p>
    </div>

    <div class="box-dark">
      <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 9.5pt; font-weight: 700; color: #DC2626; margin-bottom: 1mm;">
        CLARIFICATION 4: FOUR CORE TARGET INDUSTRY LANDING PAGES
      </div>
      <p style="color: #E2E8F0; margin: 0; font-size: 8.5pt;">
        <strong>Client Direction:</strong> Custom landing pages must be engineered specifically for four major target sectors.<br/>
        <strong>Scope Boundary:</strong> Steel Structures, Marine Engineering, Oil & Gas, and Heavy Industrial Machine Manufacturing.
      </p>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 04 OF 27</span>
    </div>
  </div>

  <!-- PAGE 05: UI/UX REDESIGN SCOPE -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 04</span>
    </div>

    <div class="section-title">
      <span>04. COMPLETE WEBSITE UI/UX REVAMP</span>
      <span style="font-size: 8.5pt; color: #64748B;">DESIGN SYSTEM</span>
    </div>

    <p>The redesign establishes a <strong>Premium Industrial Corporate</strong> aesthetic tailored for B2B procurement directors, shipyard managers, and EPC project directors across Dubai, Sharjah, and global markets.</p>

    <div class="subsection-title">DESIGN SYSTEM SPECIFICATIONS</div>
    <table>
      <thead>
        <tr>
          <th>Element</th>
          <th>Specification</th>
          <th>Design Intent & Purpose</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Color Palette</strong></td>
          <td>Dark Charcoal (<code>#07090D</code>), Off-Black (<code>#0F1218</code>), Pure White (<code>#FFFFFF</code>), Accent Red (<code>#DC2626</code>)</td>
          <td>High visual contrast reflecting heavy steel manufacturing while maintaining clean readability.</td>
        </tr>
        <tr>
          <td><strong>Typography Pair</strong></td>
          <td>Header: <code>Space Grotesk</code> / <code>JetBrains Mono</code><br/>Body: <code>Inter</code> (Regular/Medium)</td>
          <td>Technical precision typography paired with clear, human-readable body prose.</td>
        </tr>
        <tr>
          <td><strong>Component Rules</strong></td>
          <td>Fine 1px metallic borders (<code>border-gray-800</code>), subtle hover elevation, red badge tags</td>
          <td>Eliminates generic template looks; delivers a custom-engineered industrial visual feel.</td>
        </tr>
        <tr>
          <td><strong>Navigation UI</strong></td>
          <td>Dark utility bar (ISO / contacts) + White sticky main navbar with mega-menus</td>
          <td>Instant access to certifications, phone, email, and organized industry/service links.</td>
        </tr>
        <tr>
          <td><strong>Micro-Animations</strong></td>
          <td>Framer Motion scroll reveals, parallax video backdrops, smooth modal transitions</td>
          <td>Enhances engagement without slowing down page load speeds or core metrics.</td>
        </tr>
      </tbody>
    </table>

    <div class="subsection-title">RESPONSIVE & ACCESSIBILITY MATRIX</div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Desktop & Laptop (1280px - 1920px)</div>
        <div class="card-desc">Full mega-menu navigation, multi-column cards, video hero loop playback, side-by-side CTA panels.</div>
      </div>
      <div class="card">
        <div class="card-title">Tablet & Mobile (375px - 1024px)</div>
        <div class="card-desc">Touch-friendly hamburger menu, single-column stacked grids, optimized typography scale, fast touch response.</div>
      </div>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 05 OF 27</span>
    </div>
  </div>

  <!-- PAGE 06: HOMEPAGE STRUCTURE -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 05</span>
    </div>

    <div class="section-title">
      <span>05. RE-ARCHITECTED HOMEPAGE</span>
      <span style="font-size: 8.5pt; color: #64748B;">STRUCTURE & SECTIONS</span>
    </div>

    <p>The homepage is structured as a high-converting corporate narrative consisting of 8 distinct visual and functional sections:</p>

    <div class="card" style="margin-bottom: 3.5mm;">
      <div class="card-title" style="color: #DC2626;">01. Hero Section (Dynamic Video Backdrop)</div>
      <div class="card-desc">100% pure high-resolution steel fabrication video loop (/videos/steel.mp4) overlaid with dark gradient vignettes. High-impact headline ("ENGINEERED FOR STRENGTH. BUILT FOR INDUSTRY."), triple ISO badges, and primary Request a Quote CTA.</div>
    </div>

    <div class="card" style="margin-bottom: 3.5mm;">
      <div class="card-title">02. Stats Counter Bar</div>
      <div class="card-desc">Light, high-contrast bar highlighting verified plant specs: 15,000 m² Plant Area, 100+ Fabrication Machines, 150+ Skilled Staff, and 500+ Projects Completed.</div>
    </div>

    <div class="card" style="margin-bottom: 3.5mm;">
      <div class="card-title">03. Industries We Serve (5-Column Grid)</div>
      <div class="card-desc">Light surface section featuring Steel Structures, Marine Engineering, Oil & Gas, Heavy Industrial Machinery, and Energy & Power.</div>
    </div>

    <div class="card" style="margin-bottom: 3.5mm;">
      <div class="card-title">04. Core Capabilities (6-Column Obsidian Grid)</div>
      <div class="card-desc">Dark obsidian grid detailing Engineering & Detailing, Steel Fabrication, CNC Plasma Cutting, Blasting & Painting, Piping Solutions, and Installation.</div>
    </div>

    <div class="card" style="margin-bottom: 3.5mm;">
      <div class="card-title">05. Featured Projects Showcase</div>
      <div class="card-desc">3-column dark cards showcasing major delivered projects with category tags, locations, and direct case study links.</div>
    </div>

    <div class="card" style="margin-bottom: 3.5mm;">
      <div class="card-title">06. 3-Column Corporate Story & Facility Video</div>
      <div class="card-desc">Company history (38+ years), facility virtual tour video card, and interactive ISO certification cards (9001, 14001, 45001).</div>
    </div>

    <div class="card" style="margin-bottom: 3.5mm;">
      <div class="card-title">07. 3-Column Insights, Newsletter & LinkedIn Feed</div>
      <div class="card-desc">Latest technical article, Q1 2024 Newsletter PDF card, and staff LinkedIn highlights widget.</div>
    </div>

    <div class="card">
      <div class="card-title" style="color: #DC2626;">08. Pre-Footer Call to Action Banner</div>
      <div class="card-desc">High-impact conversion banner ("LET'S BUILD SOMETHING STRONGER TOGETHER") with direct trigger to Request a Quote multi-step modal.</div>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 06 OF 27</span>
    </div>
  </div>

  <!-- PAGE 07: INDUSTRY LANDING PAGES (PART 1) -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 06.1</span>
    </div>

    <div class="section-title">
      <span>06. INDUSTRY LANDING PAGES (PART 1)</span>
      <span style="font-size: 8.5pt; color: #64748B;">STEEL & MARINE</span>
    </div>

    <p>Custom-built sector landing pages designed to address the specific engineering requirements of target procurement leads:</p>

    <div class="subsection-title">1. STEEL STRUCTURES LANDING PAGE (/industries/steel-structures)</div>
    <div class="card" style="margin-bottom: 4mm;">
      <ul style="margin: 0; padding-left: 4mm;">
        <li><strong>Dedicated Video Loop</strong>: High-resolution structural fitting and welding backdrop (/videos/steel.mp4).</li>
        <li><strong>Technical Overview</strong>: Fabrication of structural steelwork for warehouses, industrial plants, commercial frames, and heavy pipe racks.</li>
        <li><strong>Material & Code Compliance</strong>: Compliance with BS EN 1090, AWS D1.1 structural welding, and AISC standards.</li>
        <li><strong>Industry Challenges</strong>: Tolerances, erection schedules, corrosion protection, and heavy crane access.</li>
        <li><strong>Direct Conversion CTA</strong>: Embedded sector quotation request form.</li>
      </ul>
    </div>

    <div class="subsection-title">2. MARINE ENGINEERING LANDING PAGE (/industries/marine)</div>
    <div class="card" style="margin-bottom: 4mm;">
      <ul style="margin: 0; padding-left: 4mm;">
        <li><strong>Dedicated Video Loop</strong>: Marine yard and shipyard fabrication loop backdrop (/videos/marine.mp4).</li>
        <li><strong>Technical Overview</strong>: Vessel structural modifications, barge fabrication, deck structures, gangways, and offshore mooring equipment.</li>
        <li><strong>Material & Code Compliance</strong>: High-yield marine-grade steel plates, IACS class society compliance, and NDT inspection protocols.</li>
        <li><strong>Industry Challenges</strong>: Saline environment corrosion, tight shipyard drydock schedules, and high-impact structural loads.</li>
        <li><strong>Direct Conversion CTA</strong>: Direct link to marine engineering quotation specialists.</li>
      </ul>
    </div>

    <div class="box-info">
      <strong>AEO Integration:</strong> Each industry landing page includes a structured FAQ block formatted with Schema.org <code>FAQPage</code> JSON-LD to feed answer engines (ChatGPT, Gemini, Perplexity).
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 07 OF 27</span>
    </div>
  </div>

  <!-- PAGE 08: INDUSTRY LANDING PAGES (PART 2) -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 06.2</span>
    </div>

    <div class="section-title">
      <span>06. INDUSTRY LANDING PAGES (PART 2)</span>
      <span style="font-size: 8.5pt; color: #64748B;">OIL & GAS / HEAVY MACHINERY</span>
    </div>

    <div class="subsection-title">3. OIL & GAS LANDING PAGE (/industries/oil-gas)</div>
    <div class="card" style="margin-bottom: 4mm;">
      <ul style="margin: 0; padding-left: 4mm;">
        <li><strong>Dedicated Video Loop</strong>: High-impact oilfield & refinery fabrication backdrop (/videos/oil-gas.mp4).</li>
        <li><strong>Technical Overview</strong>: Manufacturing of PSL-1 spec substructure masts, mud tank systems, high-pressure pipe spools, and skid units.</li>
        <li><strong>Material & Code Compliance</strong>: ASME Section VIII, API Spec 4F / 8C, NACE MR0175 sour service compliance, and 100% X-Ray NDT testing.</li>
        <li><strong>Industry Challenges</strong>: Extreme operational pressures, H2S environments, and strict API PSL-1 quality control standards.</li>
        <li><strong>Direct Conversion CTA</strong>: Gated technical data sheet download + RFQ form.</li>
      </ul>
    </div>

    <div class="subsection-title">4. HEAVY MACHINE MANUFACTURING LANDING PAGE (/industries/heavy-machinery)</div>
    <div class="card" style="margin-bottom: 4mm;">
      <ul style="margin: 0; padding-left: 4mm;">
        <li><strong>Dedicated Video Loop</strong>: Precision CNC cutting and machining loop (/videos/engiering.mp4).</li>
        <li><strong>Technical Overview</strong>: Custom machine frames, industrial processing skids, heavy equipment housings, and specialized pressure vessels.</li>
        <li><strong>Material & Code Compliance</strong>: Heavy plate cutting, stress-relieving heat treatment, and precision machining tolerances.</li>
        <li><strong>Industry Challenges</strong>: Dynamic vibration loads, tight machining tolerances, and heavy unit transport logistics.</li>
        <li><strong>Direct Conversion CTA</strong>: Direct RFQ for custom machine fabrication drawings.</li>
      </ul>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 08 OF 27</span>
    </div>
  </div>

  <!-- PAGE 09: SERVICES CATALOG ARCHITECTURE -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 07</span>
    </div>

    <div class="section-title">
      <span>07. SERVICES & CAPABILITIES ARCHITECTURE</span>
      <span style="font-size: 8.5pt; color: #64748B;">12 CORE SERVICES</span>
    </div>

    <p>The existing service catalog is re-architected into 12 structured service routes with full technical process details:</p>

    <table>
      <thead>
        <tr>
          <th>Service Title</th>
          <th>Database Slug</th>
          <th>Technical Capability & Process Highlights</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Preparation of Fabrication Drawings</strong></td>
          <td><code>preparation-of-fabrication-drawings</code></td>
          <td>3D Tekla/AutoCAD modeling, shop detailing, connection specs, and client approval release.</td>
        </tr>
        <tr>
          <td><strong>Substructure Masts Manufacturing</strong></td>
          <td><code>substructure-mast-manufacturing</code></td>
          <td>Specialized API PSL-1 mast engineering, high-yield alloy welding, and load test support.</td>
        </tr>
        <tr>
          <td><strong>Mud Tank Systems</strong></td>
          <td><code>mud-tank-systems</code></td>
          <td>Compartment tank shell welding, internal piping, hydro testing, and protective coating.</td>
        </tr>
        <tr>
          <td><strong>Piping Solutions</strong></td>
          <td><code>piping-solutions</code></td>
          <td>Carbon steel, 304/316 stainless steel, alloy spools, 100% NDT X-Ray, and hydro testing.</td>
        </tr>
        <tr>
          <td><strong>Steel Structure Fabrication & Erection</strong></td>
          <td><code>steel-structure-fabrication-erection</code></td>
          <td>Heavy beam fitting, certified SAW/GMAW welding, and onsite crane erection.</td>
        </tr>
        <tr>
          <td><strong>CNC Plasma Cutting & Machining</strong></td>
          <td><code>cnc-plasma-cutting</code></td>
          <td>Automated plate profiling, beveling, heavy thickness plate nesting, and edge machining.</td>
        </tr>
        <tr>
          <td><strong>In-House Blasting & Painting</strong></td>
          <td><code>blasting-and-painting</code></td>
          <td>SA 2.5 grit blasting inside 15,000 m² plant, epoxy primers, DFT measurement inspection.</td>
        </tr>
        <tr>
          <td><strong>Steel Materials Supply</strong></td>
          <td><code>steel-material-supply</code></td>
          <td>Structural sections, plates, pipes, flanges, and certified steel stock distribution.</td>
        </tr>
        <tr>
          <td><strong>Installation & Structural Repair</strong></td>
          <td><code>installation-and-repair</code></td>
          <td>Onsite field mobilization, structural retrofitting, repair, and certified welder deployment.</td>
        </tr>
        <tr>
          <td><strong>Technical Manpower Support</strong></td>
          <td><code>manpower-support</code></td>
          <td>Provision of qualified foremen, welding inspectors, QC engineers, and supervisors.</td>
        </tr>
      </tbody>
    </table>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 09 OF 27</span>
    </div>
  </div>

  <!-- PAGE 10: CASE STUDY CONTENT SYSTEM -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 08</span>
    </div>

    <div class="section-title">
      <span>08. CASE STUDY CONTENT SYSTEM</span>
      <span style="font-size: 8.5pt; color: #64748B;">STRUCTURED ASSET CMS</span>
    </div>

    <p>In accordance with client clarification, the "store" requirement is implemented as a <strong>structured Project & Case Study Content System</strong>:</p>

    <div class="grid-2">
      <div class="card">
        <div class="card-title">Listing View (/case-studies)</div>
        <div class="card-desc">Filter matrix by Industry, Category, and Service. Display project title, sector badge, short description, location tag, and thumbnail preview.</div>
      </div>
      <div class="card">
        <div class="card-title">Detail Page (/case-studies/[slug])</div>
        <div class="card-desc">Individual case study page structured into executive summary, challenge, engineering solution, outcome metrics, and image gallery.</div>
      </div>
    </div>

    <div class="subsection-title">INDIVIDUAL CASE STUDY PAGE ARCHITECTURE</div>
    <table class="table-accent">
      <thead>
        <tr>
          <th>Page Section</th>
          <th>Content & Structural Data</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Header Hero</strong></td>
          <td>Project Title, Category Badge, Client Location, Industry Tag, Completion Year.</td>
        </tr>
        <tr>
          <td><strong>The Challenge</strong></td>
          <td>Detailed operational constraints, technical specifications, and site hurdles.</td>
        </tr>
        <tr>
          <td><strong>The Solution</strong></td>
          <td>Engineering approach, fabrication processes utilized, and quality control steps.</td>
        </tr>
        <tr>
          <td><strong>Delivered Outcomes</strong></td>
          <td>Quantifiable results (tonnage, NDT pass rate, on-time delivery metric).</td>
        </tr>
        <tr>
          <td><strong>Media Gallery</strong></td>
          <td>High-resolution shop floor photos, fitting views, and delivered structure imagery.</td>
        </tr>
        <tr>
          <td><strong>Conversion CTA</strong></td>
          <td>Embedded form: "Request a Quote for Similar Fabrication Projects".</td>
        </tr>
      </tbody>
    </table>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 10 OF 27</span>
    </div>
  </div>

  <!-- PAGE 11: FUTURE CASE STUDIES CMS -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 09</span>
    </div>

    <div class="section-title">
      <span>09. FUTURE CASE STUDIES CMS</span>
      <span style="font-size: 8.5pt; color: #64748B;">ADMIN CONTROL</span>
    </div>

    <p>Authorized Al Nawras Steel ME staff can add, update, and manage future case studies without developer intervention using the /admin/projects portal:</p>

    <div class="subsection-title">PRISMA DATABASE SCHEMA (CaseStudy Model)</div>
    <pre>
model CaseStudy {
  id          String    @id @default(uuid())
  slug        String    @unique
  title       String
  category    String
  description String    @db.Text
  challenge   String    @db.Text
  solution    String    @db.Text
  outcome     String    @db.Text
  imageUrl    String
  published   Boolean   @default(true)
  industryId  String?
  serviceId   String?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}
    </pre>

    <div class="subsection-title">CMS MANAGEMENT WORKFLOW</div>
    <div class="grid-3">
      <div class="card">
        <div class="card-title">1. Create & Edit</div>
        <div class="card-desc">Intuitive rich-text form for title, slug, sector, challenge, solution, and outcome.</div>
      </div>
      <div class="card">
        <div class="card-title">2. Media Library</div>
        <div class="card-desc">Upload featured project images directly via /api/admin/media API.</div>
      </div>
      <div class="card">
        <div class="card-title">3. Publishing Status</div>
        <div class="card-desc">Toggle Draft / Published / Featured status instantly with 1-click update.</div>
      </div>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 11 OF 27</span>
    </div>
  </div>

  <!-- PAGE 12: NEWSLETTER & INSIGHTS -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 10</span>
    </div>

    <div class="section-title">
      <span>10. NEWSLETTER & INSIGHTS PLATFORM</span>
      <span style="font-size: 8.5pt; color: #64748B;">CORPORATE FEED</span>
    </div>

    <p>A dedicated corporate knowledge hub showcasing official quarterly newsletters and technical engineering articles:</p>

    <div class="grid-2">
      <div class="card">
        <div class="card-title">Quarterly Newsletter Hub</div>
        <div class="card-desc">Display corporate quarterly newsletters (e.g., Q1 2024 Newsletter). Includes cover thumbnail, quarter tag, executive summary, and PDF download CTA.</div>
      </div>
      <div class="card">
        <div class="card-title">PDF Download Tracking</div>
        <div class="card-desc">Newsletter PDF downloads trigger GA4 conversion events and submit lead details directly to the Enterprise CRM API.</div>
      </div>
    </div>

    <div class="subsection-title">NEWSLETTER DISPLAY CARD SPECIFICATION</div>
    <div class="box-dark">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2mm;">
        <span class="badge badge-red">Q1 2024 NEWSLETTER</span>
        <span style="font-size: 8pt; color: #94A3B8;">PDF DOCUMENT (2.4 MB)</span>
      </div>
      <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 11pt; font-weight: 700; color: #FFFFFF; margin-bottom: 1.5mm;">
        AL NAWRAS STEEL INDUSTRIAL QUARTERLY REPORT
      </div>
      <div style="font-size: 8.5pt; color: #94A3B8; margin-bottom: 3mm;">
        Key operational updates on 15,000 m² plant expansions, API PSL-1 rig mast certifications, and major offshore piping deliveries.
      </div>
      <div style="display: flex; gap: 3mm;">
        <span class="badge badge-dark" style="border: 1px solid #334155;">READ ONLINE</span>
        <span class="badge badge-red">DOWNLOAD PDF -></span>
      </div>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 12 OF 27</span>
    </div>
  </div>

  <!-- PAGE 13: LINKEDIN STAFF CONTENT -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 11</span>
    </div>

    <div class="section-title">
      <span>11. LINKEDIN STAFF CONTENT INTEGRATION</span>
      <span style="font-size: 8.5pt; color: #64748B;">SOCIAL PROOF</span>
    </div>

    <p>Display short excerpts and direct links to LinkedIn posts published by executive leadership and senior technical staff:</p>

    <div class="subsection-title">ARCHITECTURAL RELIABILITY RULE</div>
    <div class="box-warning">
      <strong>Strict Browser Scraping Prevention:</strong> Scraping LinkedIn directly from client browsers is unstable due to rate limits and CORS policies. The system utilizes a CMS-managed LinkedIn Highlights repository stored in PostgreSQL. Authorized staff enter post URLs, excerpts, and images in /admin/insights/linkedin. If official LinkedIn API access is provided, a server-side background worker automatically synchronizes posts.
    </div>

    <div class="subsection-title">LINKEDIN POST CARD UI DESIGN</div>
    <div class="grid-2">
      <div class="card" style="border-top: 3px solid #0077B5;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2mm;">
          <span style="font-weight: 700; font-size: 9pt; color: #0F172A;">Technical Director</span>
          <span style="font-size: 7.5pt; color: #0077B5; font-family: 'JetBrains Mono', monospace;">LINKEDIN</span>
        </div>
        <div class="card-desc" style="font-style: italic; margin-bottom: 3mm;">
          "Successfully completed hydro-testing of 100% X-Ray inspected pipe spools for offshore marine project..."
        </div>
        <div style="font-size: 7.5pt; color: #64748B; font-family: 'JetBrains Mono', monospace;">View Full Post on LinkedIn -></div>
      </div>

      <div class="card" style="border-top: 3px solid #0077B5;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2mm;">
          <span style="font-weight: 700; font-size: 9pt; color: #0F172A;">Operations Manager</span>
          <span style="font-size: 7.5pt; color: #0077B5; font-family: 'JetBrains Mono', monospace;">LINKEDIN</span>
        </div>
        <div class="card-desc" style="font-style: italic; margin-bottom: 3mm;">
          "Our Sharjah plant has upgraded CNC plasma plate profiling machinery, expanding capacity for heavy plate structural steel..."
        </div>
        <div style="font-size: 7.5pt; color: #64748B; font-family: 'JetBrains Mono', monospace;">View Full Post on LinkedIn -></div>
      </div>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 13 OF 27</span>
    </div>
  </div>

  <!-- PAGE 14: TECHNICAL SEO & AEO -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 12 & 13</span>
    </div>

    <div class="section-title">
      <span>12 & 13. TECHNICAL SEO & AEO ARCHITECTURE</span>
      <span style="font-size: 8.5pt; color: #64748B;">SEARCH DISCOVERABILITY</span>
    </div>

    <p>Comprehensive search engine and answer engine optimization designed for Google, Bing, ChatGPT, Gemini, and Perplexity:</p>

    <div class="subsection-title">TECHNICAL SEO DELIVERABLES</div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Dynamic XML Sitemap</div>
        <div class="card-desc">Auto-generated /sitemap.xml indexing all static, industry, service, product, and case study routes.</div>
      </div>
      <div class="card">
        <div class="card-title">Robots.txt & Canonical Tags</div>
        <div class="card-desc">Standardized crawler directive configuration and canonical URL tag injection preventing duplicate content flags.</div>
      </div>
      <div class="card">
        <div class="card-title">PageSEO Meta Overrides</div>
        <div class="card-desc">Admin CMS model enabling custom title tags, meta descriptions, and OpenGraph social preview images per URL.</div>
      </div>
      <div class="card">
        <div class="card-title">Semantic HTML5 & Alt Text</div>
        <div class="card-desc">Strict &lt;h1&gt; to &lt;h3&gt; heading hierarchy, accessible landmark elements, and image descriptive alt attributes.</div>
      </div>
    </div>

    <div class="subsection-title">ANSWER ENGINE OPTIMIZATION (AEO) SCHEMA MATRIX</div>
    <table>
      <thead>
        <tr>
          <th>Schema.org Type</th>
          <th>Implementation Target</th>
          <th>Search Engine Benefit</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>Organization</code></td>
          <td>Root Site (<code>/</code>)</td>
          <td>Establishes Al Nawras Steel ME corporate identity, address, HFZ location, and phone numbers in Knowledge Graphs.</td>
        </tr>
        <tr>
          <td><code>Service</code></td>
          <td>Service Catalog Pages</td>
          <td>Feeds AI search models exact fabrication capabilities, material specs, and plant capacities.</td>
        </tr>
        <tr>
          <td><code>FAQPage</code></td>
          <td>Industry Landing Pages</td>
          <td>Direct Q&A indexing for AI answer engines (e.g. "How to request quote for oilfield mud tanks?").</td>
        </tr>
        <tr>
          <td><code>BreadcrumbList</code></td>
          <td>All Internal Routes</td>
          <td>Renders clean hierarchical site breadcrumbs in Google Search results.</td>
        </tr>
      </tbody>
    </table>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 14 OF 27</span>
    </div>
  </div>

  <!-- PAGE 15: GA4, GSC & LINKEDIN INSIGHT -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 14, 15, 16</span>
    </div>

    <div class="section-title">
      <span>14-16. GA4, GSC & LINKEDIN INSIGHT TAG</span>
      <span style="font-size: 8.5pt; color: #64748B;">CONVERSION TRACKING</span>
    </div>

    <p>Integration of official analytics and B2B tracking tools to measure visitor traffic, form conversions, and campaign ROI:</p>

    <div class="subsection-title">1. GOOGLE ANALYTICS 4 (GA4) INTEGRATION</div>
    <p>Deployment of custom event tracking via <code>AnalyticsProvider.tsx</code>:</p>
    <ul>
      <li><code>generate_lead</code>: Triggered on successful Request a Quote or Contact Us form submission.</li>
      <li><code>file_download</code>: Triggered when visitors download the Q1 2024 Newsletter PDF or technical data sheets.</li>
      <li><code>view_industry</code>: Tracks engagement across Steel Structures, Marine, Oil & Gas, and Heavy Machinery pages.</li>
    </ul>

    <div class="subsection-title">2. GOOGLE SEARCH CONSOLE (GSC)</div>
    <div class="card" style="margin-bottom: 4mm;">
      <div class="card-title">Indexing & Health Monitoring</div>
      <div class="card-desc">Domain ownership verification, XML sitemap submission, coverage error monitoring, and keyword search impression tracking.</div>
    </div>

    <div class="subsection-title">3. LINKEDIN INSIGHT TAG INTEGRATION</div>
    <div class="card" style="margin-bottom: 4mm;">
      <div class="card-title">Global Script Injection (LinkedInInsightTag.tsx)</div>
      <div class="card-desc">Global injection of LinkedIn Partner ID script. Enables B2B website demographic reporting (visitor company size, job title, industry) and tracks conversion events for LinkedIn ad campaigns.</div>
    </div>

    <div class="box-info">
      <strong>Privacy & GDPR Compliance:</strong> All tracking scripts run server-side sanitized parameters and respect user cookie consent configurations.
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 15 OF 27</span>
    </div>
  </div>

  <!-- PAGE 16: ENTERPRISE CRM API INTEGRATION -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 17</span>
    </div>

    <div class="section-title">
      <span>17. ENTERPRISE CRM API INTEGRATION</span>
      <span style="font-size: 8.5pt; color: #64748B;">CORE PIPELINE</span>
    </div>

    <p>A decoupled, zero-lead-loss lead ingestion pipeline connecting website forms directly to the client's custom Enterprise CRM API:</p>

    <div class="subsection-title">SYSTEM PIPELINE ARCHITECTURE</div>
    <pre>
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
    </pre>

    <div class="subsection-title">PERSISTENCE FIRST RULE</div>
    <div class="box-dark">
      <p style="color: #E2E8F0; margin: 0;">
        <strong>Zero Lead Loss Guarantee:</strong> Form submissions are immediately written to the PostgreSQL database with status <code>PENDING</code> <em>before</em> any external CRM HTTP call is made. Website form success is never dependent on external network availability.
      </p>
    </div>

    <div class="subsection-title">SECURE SERVER-SIDE PROXY</div>
    <p>Sensitive CRM API tokens, endpoint URLs, and authorization headers remain 100% server-side inside <code>.env</code> variables, preventing credential exposure to browser clients.</p>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 16 OF 27</span>
    </div>
  </div>

  <!-- PAGE 17: CRM QUEUE & ERROR HANDLING -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 18 & 19</span>
    </div>

    <div class="section-title">
      <span>18 & 19. CRM QUEUE & ERROR HANDLING</span>
      <span style="font-size: 8.5pt; color: #64748B;">RETRY & AUDIT LOGS</span>
    </div>

    <div class="subsection-title">1. AUTOMATED RETRY WORKER (processLeadQueue)</div>
    <p>In the event of temporary CRM API downtime or network failure, an automated queue background worker continuously retries failed leads up to 5 times using exponential backoff.</p>

    <div class="subsection-title">2. AUDIT LOGGING TABLE (CRMSyncLog Model)</div>
    <pre>
model CRMSyncLog {
  id         String   @id @default(uuid())
  leadId     String
  endpoint   String
  status     String   // "SUCCESS" | "FAILED"
  statusCode Int?
  requestBody String  @db.Text
  responseBody String @db.Text
  createdAt  DateTime @default(now())
}
    </pre>

    <div class="subsection-title">3. SPAM TRAP & BOT PROTECTION</div>
    <div class="card">
      <div class="card-title">Client-Side Honeypot Field</div>
      <div class="card-desc">Forms contain a hidden input field (<code>fax_number</code>). Automated spam bots fill this field, causing the API to silently reject the bot without processing database or CRM calls.</div>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 17 OF 27</span>
    </div>
  </div>

  <!-- PAGE 18: REQUEST A QUOTE SYSTEM -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 20</span>
    </div>

    <div class="section-title">
      <span>20. REQUEST A QUOTE CONVERSION ENGINE</span>
      <span style="font-size: 8.5pt; color: #64748B;">LEAD CAPTURE</span>
    </div>

    <p>A multi-step quotation request engine available via global header button, pre-footer banners, and dedicated route (/request-a-quote):</p>

    <div class="subsection-title">FIELD MAPPING MATRIX TO ENTERPRISE CRM</div>
    <table>
      <thead>
        <tr>
          <th>Form Input Field</th>
          <th>Validation Rule</th>
          <th>CRM API Target Parameter</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>First Name & Last Name</strong></td>
          <td>Required (Text)</td>
          <td><code>first_name</code>, <code>last_name</code></td>
        </tr>
        <tr>
          <td><strong>Corporate Email</strong></td>
          <td>Required (Valid Email)</td>
          <td><code>email</code></td>
        </tr>
        <tr>
          <td><strong>Phone Number</strong></td>
          <td>Required (Intl Format)</td>
          <td><code>phone</code></td>
        </tr>
        <tr>
          <td><strong>Company Name</strong></td>
          <td>Required (Text)</td>
          <td><code>company_name</code></td>
        </tr>
        <tr>
          <td><strong>Industry Sector</strong></td>
          <td>Required (Dropdown)</td>
          <td><code>industry_sector</code></td>
        </tr>
        <tr>
          <td><strong>Required Service</strong></td>
          <td>Required (Dropdown)</td>
          <td><code>service_requested</code></td>
        </tr>
        <tr>
          <td><strong>Project Specifications</strong></td>
          <td>Optional (Textarea)</td>
          <td><code>project_details</code></td>
        </tr>
        <tr>
          <td><strong>UTM Source & Campaign</strong></td>
          <td>Automated URL Capture</td>
          <td><code>utm_source</code>, <code>utm_campaign</code></td>
        </tr>
      </tbody>
    </table>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 18 OF 27</span>
    </div>
  </div>

  <!-- PAGE 19: ADMIN CMS & CONTROL PLATFORM -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 21</span>
    </div>

    <div class="section-title">
      <span>21. CMS & ADMIN CONTROL PLATFORM</span>
      <span style="font-size: 8.5pt; color: #64748B;">PORTAL MODULARITY</span>
    </div>

    <p>A secure administrative control center (/admin) for authorized Al Nawras Steel ME team members:</p>

    <div class="grid-2">
      <div class="card">
        <div class="card-title">1. Lead Management Queue</div>
        <div class="card-desc">View, filter, export, and manually trigger CRM sync retries for incoming quotation inquiries.</div>
      </div>
      <div class="card">
        <div class="card-title">2. Media Library (/admin/media)</div>
        <div class="card-desc">Upload, inspect, and delete project imagery, facility photos, and drawing attachments.</div>
      </div>
      <div class="card">
        <div class="card-title">3. Projects & Case Studies Editor</div>
        <div class="card-desc">Full CRUD editor for creating, editing, and categorizing case studies.</div>
      </div>
      <div class="card">
        <div class="card-title">4. CRM Health Dashboard</div>
        <div class="card-desc">Real-time status metrics showing CRM API connection health, synced counts, and error logs.</div>
      </div>
    </div>

    <div class="subsection-title">ROLE-BASED ACCESS CONTROL (RBAC)</div>
    <div class="box-dark">
      <ul style="margin: 0; padding-left: 4mm; color: #E2E8F0;">
        <li><code>SUPER_ADMIN</code>: Full system access, staff user management, CRM settings configuration.</li>
        <li><code>CONTENT_MANAGER</code>: Edit case studies, services, industry text, and media uploads.</li>
        <li><code>LEAD_MANAGER</code>: View lead queue, export inquiries, trigger CRM manual sync.</li>
        <li><code>SEO_MANAGER</code>: Manage page titles, meta descriptions, and sitemap settings.</li>
      </ul>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 19 OF 27</span>
    </div>
  </div>

  <!-- PAGE 20: RESPONSIVE, PERFORMANCE & ACCESSIBILITY -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 22, 23, 24</span>
    </div>

    <div class="section-title">
      <span>22-24. PERFORMANCE & ACCESSIBILITY</span>
      <span style="font-size: 8.5pt; color: #64748B;">CORE METRICS</span>
    </div>

    <div class="subsection-title">1. PERFORMANCE OPTIMIZATION GOALS</div>
    <ul>
      <li><strong>Bundle Size Optimization</strong>: Shared JS bundle payload under 90 kB for ultra-fast mobile loading.</li>
      <li><strong>Next.js Image Optimization</strong>: Automated WebP conversion, responsive sizing, and lazy loading.</li>
      <li><strong>Font Optimization</strong>: Zero layout shift (CLS) via <code>next/font</code> self-hosted Google Fonts.</li>
    </ul>

    <div class="subsection-title">2. ACCESSIBILITY COMPLIANCE (WCAG 2.1)</div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Contrast & Color</div>
        <div class="card-desc">Text elements maintain minimum 4.5:1 contrast ratio over background surfaces.</div>
      </div>
      <div class="card">
        <div class="card-title">Keyboard Navigation</div>
        <div class="card-desc">Full keyboard tab focus navigation across main menu dropdowns, forms, and modals.</div>
      </div>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 20 OF 27</span>
    </div>
  </div>

  <!-- PAGE 21: QA & DEPLOYMENT PROTOCOL -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 25 & 26</span>
    </div>

    <div class="section-title">
      <span>25 & 26. QA & DEPLOYMENT PROTOCOL</span>
      <span style="font-size: 8.5pt; color: #64748B;">LAUNCH GATEWAYS</span>
    </div>

    <div class="subsection-title">QUALITY ASSURANCE TESTING MATRIX</div>
    <table>
      <thead>
        <tr>
          <th>Testing Category</th>
          <th>Scope & Verification Steps</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Cross-Browser Testing</strong></td>
          <td>Verification across Chrome, Safari, Edge, Firefox, and mobile Safari/Chrome.</td>
        </tr>
        <tr>
          <td><strong>Lead Pipeline Smoke Test</strong></td>
          <td>Testing form submissions against mock & live Enterprise CRM API endpoints.</td>
        </tr>
        <tr>
          <td><strong>Build & Route Verification</strong></td>
          <td>Clean compilation of all 25+ static and dynamic Next.js App Router routes.</td>
        </tr>
        <tr>
          <td><strong>Security Audit</strong></td>
          <td>Password hashing verification, environment secret protection, SQL injection prevention via Prisma.</td>
        </tr>
      </tbody>
    </table>

    <div class="subsection-title">PRODUCTION DEPLOYMENT STEPS</div>
    <div class="card">
      <div class="card-title">Production Cutover</div>
      <div class="card-desc">Environment variable configuration, PostgreSQL database migration (prisma db push), SSL certificate setup, domain DNS record pointing, and production deployment.</div>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 21 OF 27</span>
    </div>
  </div>

  <!-- PAGE 22: 7-WEEK PROJECT TIMELINE -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 27</span>
    </div>

    <div class="section-title">
      <span>27. 7-WEEK PROJECT TIMELINE</span>
      <span style="font-size: 8.5pt; color: #64748B;">DELIVERY SCHEDULE</span>
    </div>

    <table>
      <thead>
        <tr>
          <th>Phase / Week</th>
          <th>Focus Area</th>
          <th>Key Deliverables & Milestones</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Week 1</strong></td>
          <td>Discovery & Audit</td>
          <td>Technical audit, URL mapping, content architecture, CRM API schema alignment.</td>
        </tr>
        <tr>
          <td><strong>Week 2</strong></td>
          <td>Design System</td>
          <td>Component library, typography tokens, color system, homepage wireframes approval.</td>
        </tr>
        <tr>
          <td><strong>Week 3</strong></td>
          <td>Frontend Revamp</td>
          <td>Next.js 14 App Router build, homepage layout, header/footer components setup.</td>
        </tr>
        <tr>
          <td><strong>Week 4</strong></td>
          <td>Industries & Services</td>
          <td>4 Sector landing pages, 12 service catalog pages, case study system build.</td>
        </tr>
        <tr>
          <td><strong>Week 5</strong></td>
          <td>Newsletter & CMS</td>
          <td>Newsletter hub, LinkedIn highlights widget, admin control panel (/admin).</td>
        </tr>
        <tr>
          <td><strong>Week 6</strong></td>
          <td>CRM & SEO/AEO</td>
          <td>CRM API proxy setup, retry queue logging, GA4 event tracking, Schema.org setup.</td>
        </tr>
        <tr>
          <td><strong>Week 7</strong></td>
          <td>QA & Deployment</td>
          <td>Cross-browser testing, UAT approval, SSL setup, final production domain launch.</td>
        </tr>
      </tbody>
    </table>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 22 OF 27</span>
    </div>
  </div>

  <!-- PAGE 23: COMMERCIAL PRICING OPTIONS -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 28 & 29</span>
    </div>

    <div class="section-title">
      <span>28 & 29. COMMERCIAL PRICING OPTIONS</span>
      <span style="font-size: 8.5pt; color: #64748B;">PROPOSAL OPTIONS</span>
    </div>

    <p>Two commercial package options tailored to Al Nawras Steel ME's internal workflows:</p>

    <div class="grid-2">
      <div class="card" style="border-top: 4px solid #64748B;">
        <div class="card-title">OPTION A: CLIENT PROVIDES CONTENT</div>
        <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 16pt; font-weight: 900; color: #0F172A; margin: 2mm 0;">
          ₹1,00,000 INR
        </div>
        <div class="card-desc" style="margin-bottom: 3mm;">
          Al Nawras Steel ME provides all final, approved copy, industry texts, service details, project descriptions, high-res photos, and corporate material.
        </div>
        <ul style="margin: 0; padding-left: 4mm; font-size: 8pt;">
          <li>Developer executes UI/UX redesign & code build</li>
          <li>CRM API proxy integration</li>
          <li>SEO/AEO & Analytics setup</li>
          <li>QA & Production deployment</li>
        </ul>
      </div>

      <div class="box-recommended">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div class="card-title" style="color: #DC2626;">OPTION B: RECOMMENDED PACKAGE</div>
          <span class="badge badge-red">RECOMMENDED</span>
        </div>
        <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 17pt; font-weight: 900; color: #DC2626; margin: 2mm 0;">
          ₹1,25,000 INR
        </div>
        <div class="card-desc" style="margin-bottom: 3mm; color: #7F1D1D; font-size: 9pt; font-weight: 500;">
          Includes Option A <strong>PLUS</strong> complete review of existing website content, content structuring, sector copywriting assistance, case study organization, and migration support.
        </div>
        <ul style="margin: 0; padding-left: 4mm; font-size: 8.5pt; color: #7F1D1D;">
          <li><strong>All technical & UI/UX scope included</strong></li>
          <li><strong>Content structuring & sector copywriting</strong></li>
          <li><strong>Case study asset organization</strong></li>
          <li><strong>Full migration assistance & formatting</strong></li>
        </ul>
      </div>
    </div>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 23 OF 27</span>
    </div>
  </div>

  <!-- PAGE 24: DETAILED COST BREAKDOWN -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 30</span>
    </div>

    <div class="section-title">
      <span>30. DETAILED COST BREAKDOWN (OPTION B)</span>
      <span style="font-size: 8.5pt; color: #64748B;">ITEMIZED INVENTORY</span>
    </div>

    <p>Itemized commercial investment breakdown for the **Recommended Package B (₹1,25,000 INR)**:</p>

    <table class="table-accent">
      <thead>
        <tr>
          <th>#</th>
          <th>Deliverable Module / Scope Description</th>
          <th style="text-align: right;">Cost (INR)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>01</td>
          <td><strong>UI/UX Redesign & Design System</strong> — Industrial corporate visual redesign, typography, color tokens, responsive navigation.</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹25,000</td>
        </tr>
        <tr>
          <td>02</td>
          <td><strong>Existing Website Frontend Revamp</strong> — Next.js 14 App Router build, homepage layout revamp, stats bar, about story section.</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹28,000</td>
        </tr>
        <tr>
          <td>03</td>
          <td><strong>Industry & Service Pages</strong> — 4 sector landing pages (Steel, Marine, Oil & Gas, Heavy Machinery) + 12 service catalog pages.</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹12,000</td>
        </tr>
        <tr>
          <td>04</td>
          <td><strong>Case Study Management System</strong> — Projects database, case study listing, detail page architecture, and future case study CMS editor.</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹10,000</td>
        </tr>
        <tr>
          <td>05</td>
          <td><strong>Newsletter / Insights / LinkedIn</strong> — Quarterly newsletter archive, PDF download tracking, and CMS-managed LinkedIn staff highlights.</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹6,000</td>
        </tr>
        <tr>
          <td>06</td>
          <td><strong>Enterprise CRM API Integration</strong> — Server-side API proxy, PostgreSQL lead queue (PENDING/SYNCED/FAILED), automated retry worker.</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹12,000</td>
        </tr>
        <tr>
          <td>07</td>
          <td><strong>GA4 + GSC + LinkedIn Insight Tag</strong> — Google Analytics 4 conversion tracking, Search Console submission, LinkedIn partner scripts.</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹6,000</td>
        </tr>
        <tr>
          <td>08</td>
          <td><strong>SEO & AEO Architecture</strong> — Dynamic sitemap generator, robots.txt, canonical tags, and Schema.org JSON-LD (Organization, Service, FAQPage).</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹9,000</td>
        </tr>
        <tr>
          <td>09</td>
          <td><strong>Responsive / Accessibility / Performance</strong> — Core Web Vitals optimization, WebP compression, keyboard focus accessibility.</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹5,000</td>
        </tr>
        <tr>
          <td>10</td>
          <td><strong>QA, Deployment & Support</strong> — End-to-end quotation smoke testing, server setup, SSL configuration, 30-day post-launch warranty.</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹12,000</td>
        </tr>
        <tr style="background: #0F172A; color: #FFFFFF; font-size: 10pt;">
          <td colspan="2" style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-weight: 800; text-align: right; border-color: #0F172A;">TOTAL COMMERCIAL INVESTMENT</td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 900; color: #DC2626; border-color: #0F172A; font-size: 11pt;">₹1,25,000</td>
        </tr>
      </tbody>
    </table>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 24 OF 27</span>
    </div>
  </div>

  <!-- PAGE 25: PAYMENT SCHEDULE & TERMS -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 31 & 32</span>
    </div>

    <div class="section-title">
      <span>31 & 32. PAYMENT SCHEDULE & TERMS</span>
      <span style="font-size: 8.5pt; color: #64748B;">MILESTONES & RESPONSIBILITIES</span>
    </div>

    <div class="subsection-title">PAYMENT DISBURSEMENT SCHEDULE</div>
    <table>
      <thead>
        <tr>
          <th>Milestone Trigger</th>
          <th>Deliverable Scope</th>
          <th>Percentage</th>
          <th style="text-align: right;">Amount (INR)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Milestone 1</strong></td>
          <td>Project Commencement & Contract Signing</td>
          <td><strong>40%</strong></td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹50,000</td>
        </tr>
        <tr>
          <td><strong>Milestone 2</strong></td>
          <td>UI/UX Design System Approval & Core Frontend Build</td>
          <td><strong>30%</strong></td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹37,500</td>
        </tr>
        <tr>
          <td><strong>Milestone 3</strong></td>
          <td>Feature Completion (CMS, Sector Pages, CRM API Integration) & UAT</td>
          <td><strong>20%</strong></td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹25,000</td>
        </tr>
        <tr>
          <td><strong>Milestone 4</strong></td>
          <td>Final QA, Production Deployment & Client Sign-Off</td>
          <td><strong>10%</strong></td>
          <td style="text-align: right; font-family: 'JetBrains Mono', monospace; font-weight: 700;">₹12,500</td>
        </tr>
      </tbody>
    </table>

    <div class="subsection-title">CLIENT RESPONSIBILITIES & DEPENDENCIES</div>
    <ul>
      <li><strong>Access Provision</strong>: Web hosting, DNS records, GA4 property ID, GSC verification access, and LinkedIn Partner ID.</li>
      <li><strong>CRM API Documentation</strong>: Custom CRM API endpoint URLs, authorization tokens, and request parameter mappings.</li>
      <li><strong>Corporate Assets</strong>: Approved logos, facility photos, project descriptions, newsletter PDFs, and staff LinkedIn profile links.</li>
      <li><strong>Approvals</strong>: Written feedback and milestone sign-off within 3 business days of submission.</li>
    </ul>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 25 OF 27</span>
    </div>
  </div>

  <!-- PAGE 26: EXCLUSIONS & GOVERNANCE -->
  <div class="page">
    <div class="page-header">
      <span>AL NAWRAS STEEL ME — PROJECT PROPOSAL</span>
      <span class="brand">SECTION 33-36</span>
    </div>

    <div class="section-title">
      <span>33-36. EXCLUSIONS & GOVERNANCE</span>
      <span style="font-size: 8.5pt; color: #64748B;">TERMS & WARRANTY</span>
    </div>

    <div class="subsection-title">1. EXPLICIT SCOPE EXCLUSIONS</div>
    <div class="box-warning">
      The following items are outside the scope of this quotation:
      <ul style="margin: 2mm 0 0 0; padding-left: 4mm;">
        <li>Domain registration or annual web hosting server renewal fees.</li>
        <li>Internal development or database modifications to the client's custom CRM backend.</li>
        <li>Third-party API subscription costs (if applicable).</li>
        <li>Professional onsite photography or video production services.</li>
        <li>Multi-language translation services (e.g., Arabic website localization).</li>
        <li>E-commerce functionality, shopping carts, or online payment gateways.</li>
      </ul>
    </div>

    <div class="subsection-title">2. CHANGE REQUEST POLICY</div>
    <p>Any additions or scope changes requested after contract sign-off will be estimated as a formal Change Request and billed separately upon written client authorization.</p>

    <div class="subsection-title">3. POST-LAUNCH TECHNICAL WARRANTY</div>
    <p>Includes <strong>30 Days of Complimentary Technical Support</strong> post-deployment covering bug fixes, CRM queue retry tuning, and minor post-launch corrections.</p>

    <div class="page-footer">
      <span class="confidential">CONFIDENTIAL — AL NAWRAS STEEL MIDDLE EAST FZC</span>
      <span>PAGE 26 OF 27</span>
    </div>
  </div>

  <!-- PAGE 27: ACCEPTANCE & SIGN-OFF -->
  <div class="page page-dark" style="display: flex; flex-direction: column; justify-content: space-between; padding: 20mm;">
    <div>
      <div class="section-title" style="color: #FFFFFF; border-color: #DC2626;">
        <span>27. ACCEPTANCE & AUTHORIZATION</span>
        <span style="font-size: 8.5pt; color: #94A3B8;">SIGN-OFF GATEWAY</span>
      </div>

      <p style="color: #94A3B8; margin-bottom: 6mm;">
        By signing below, Al Nawras Steel Middle East FZC accepts this proposal, scope of work, technical architecture, and commercial payment schedule.
      </p>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; margin-top: 10mm;">
        <div style="background: #0F172A; border: 1px solid #1E293B; border-radius: 6px; padding: 6mm;">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 8.5pt; color: #DC2626; text-transform: uppercase; margin-bottom: 4mm;">
            // FOR AL NAWRAS STEEL MIDDLE EAST FZC
          </div>
          <div style="border-bottom: 1px solid #334155; margin-bottom: 4mm; padding-bottom: 8mm; font-size: 8pt; color: #64748B;">
            Authorized Signature
          </div>
          <div style="font-size: 9pt; color: #FFFFFF; font-weight: 700;">Name: ___________________________</div>
          <div style="font-size: 9pt; color: #94A3B8; margin-top: 1mm;">Title: ____________________________</div>
          <div style="font-size: 9pt; color: #94A3B8; margin-top: 1mm;">Date: ____________________________</div>
        </div>

        <div style="background: #0F172A; border: 1px solid #1E293B; border-radius: 6px; padding: 6mm;">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 8.5pt; color: #DC2626; text-transform: uppercase; margin-bottom: 4mm;">
            // FOR TECHNICAL ENGINEERING TEAM
          </div>
          <div style="border-bottom: 1px solid #334155; margin-bottom: 4mm; padding-bottom: 8mm; font-size: 8pt; color: #64748B;">
            Authorized Signature
          </div>
          <div style="font-size: 9pt; color: #FFFFFF; font-weight: 700;">Name: Lead Technical Architect</div>
          <div style="font-size: 9pt; color: #94A3B8; margin-top: 1mm;">Title: Senior Project Lead</div>
          <div style="font-size: 9pt; color: #94A3B8; margin-top: 1mm;">Date: August 2026</div>
        </div>
      </div>
    </div>

    <div>
      <div style="text-align: center; background: #0F172A; border: 1px solid #1E293B; border-top: 3px solid #DC2626; border-radius: 6px; padding: 6mm; margin-bottom: 6mm;">
        <div style="font-family: 'Space Grotesk', 'JetBrains Mono', monospace; font-size: 14pt; font-weight: 900; color: #FFFFFF; text-transform: uppercase; margin-bottom: 2mm;">
          THANK YOU FOR YOUR PARTNERSHIP
        </div>
        <div style="font-size: 9pt; color: #94A3B8;">
          Al Nawras Steel Middle East FZC — Hamriyah Free Zone, Sharjah, UAE
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #1E293B; padding-top: 4mm; font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; color: #64748B;">
        <div>CONFIDENTIAL — FOR AL NAWRAS STEEL ME INTERNAL REVIEW ONLY</div>
        <div>PAGE 27 OF 27</div>
      </div>
    </div>
  </div>

</body>
</html>`;

const htmlFilePath = path.join(__dirname, '../scratch/proposal_pdf_source.html');
const outputPdfPath = path.join(__dirname, '../QUOTATION_AND_PROPOSAL_AL_NAWRAS_STEEL.pdf');

fs.writeFileSync(htmlFilePath, htmlContent, 'utf8');
console.log('HTML source written to:', htmlFilePath);

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const command = `"${chromePath}" --headless --disable-gpu --print-to-pdf="${outputPdfPath}" "${htmlFilePath}"`;

console.log('Executing Chrome PDF generation...');
execSync(command);

console.log('PDF successfully generated at:', outputPdfPath);
