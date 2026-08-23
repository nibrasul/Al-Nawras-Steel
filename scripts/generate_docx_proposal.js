const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableCell,
  TableRow,
  BorderStyle,
  WidthType,
  AlignmentType,
  HeadingLevel,
  ShadingType,
  Header,
  Footer,
  PageNumber,
} = require('docx');
const fs = require('fs');
const path = require('path');

const generateDocx = async () => {
  console.log('Generating native Microsoft Word (.docx) proposal...');

  const createCell = (text, isHeader = false, isTotal = false, widthPercent = 33) => {
    return new TableCell({
      children: [
        new Paragraph({
          children: [
            new TextRun({
              text: text,
              bold: isHeader || isTotal,
              color: isHeader ? 'FFFFFF' : isTotal ? '991B1B' : '1E293B',
              size: 19, // 9.5pt
              font: 'Inter',
            }),
          ],
        }),
      ],
      shading: {
        fill: isHeader ? '0F172A' : isTotal ? 'FEF2F2' : 'FFFFFF',
      },
      width: {
        size: widthPercent,
        type: WidthType.PERCENTAGE,
      },
      margins: {
        top: 120,
        bottom: 120,
        left: 140,
        right: 140,
      },
    });
  };

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: 'Inter',
            size: 20, // 10pt
            color: '334155',
          },
          paragraph: {
            spacing: { line: 276, after: 140 }, // 1.38 line spacing, 7pt space after
          },
        },
      },
    },
    sections: [
      {
        properties: {},
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'AL NAWRAS STEEL ME  |  TECHNICAL & COMMERCIAL PROPOSAL  |  REF: AN-PROPOSAL-2026-V1',
                    size: 15,
                    color: '64748B',
                    bold: true,
                    font: 'Inter',
                  }),
                ],
                alignment: AlignmentType.RIGHT,
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'CONFIDENTIAL & PROPRIETARY  |  AL NAWRAS STEEL MIDDLE EAST FZC',
                    size: 15,
                    color: '64748B',
                    font: 'Inter',
                  }),
                ],
                alignment: AlignmentType.LEFT,
              }),
            ],
          }),
        },
        children: [
          // COVER HEADER
          new Paragraph({
            children: [
              new TextRun({
                text: 'AL NAWRAS STEEL MIDDLE EAST FZC',
                bold: true,
                size: 28,
                color: 'DC2626',
                font: 'Inter',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'TECHNICAL & COMMERCIAL PROJECT PROPOSAL',
                bold: true,
                size: 40, // 20pt
                color: '0F172A',
                font: 'Inter',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'Existing Website Revamp, Enterprise Content Management, SEO/AEO System & Custom CRM Integration',
                size: 22,
                color: '64748B',
                italic: true,
                font: 'Inter',
              }),
            ],
          }),
          new Paragraph({ text: '' }), // Spacer

          // DOCUMENT CONTROL METADATA TABLE
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  createCell('Document Reference', true, false, 30),
                  createCell('AN-PROPOSAL-2026-V1', false, false, 70),
                ],
              }),
              new TableRow({
                children: [
                  createCell('Client Name', true, false, 30),
                  createCell('Al Nawras Steel Middle East FZC', false, false, 70),
                ],
              }),
              new TableRow({
                children: [
                  createCell('Operational Location', true, false, 30),
                  createCell('Plot 1L-28,29, Hamriyah Free Zone, Sharjah / Dubai, UAE', false, false, 70),
                ],
              }),
              new TableRow({
                children: [
                  createCell('Existing Website', true, false, 30),
                  createCell('https://www.alnawrassteel.me/', false, false, 70),
                ],
              }),
              new TableRow({
                children: [
                  createCell('Date of Issue', true, false, 30),
                  createCell('August 2026', false, false, 70),
                ],
              }),
              new TableRow({
                children: [
                  createCell('Quotation Validity', true, false, 30),
                  createCell('15 Calendar Days from Issue Date', false, false, 70),
                ],
              }),
            ],
          }),

          new Paragraph({ text: '' }),

          // SECTION 1: EXECUTIVE SUMMARY
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [
              new TextRun({
                text: '1. Executive Summary & Corporate Rationale',
                bold: true,
                size: 28,
                color: '0F172A',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'Al Nawras Steel Middle East FZC ("Al Nawras Steel ME") is an established industrial leader operating from a 15,000 m² heavy steel fabrication plant in Hamriyah Free Zone, Sharjah, UAE. Operating since 1986, the company delivers certified fabrication and engineering solutions across key sectors, including Steel Structures, Marine Engineering, Oil & Gas, and Heavy Industrial Machine Manufacturing.',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'To align Al Nawras Steel ME\'s digital presence with its position in the Middle East and international markets, this project delivers a comprehensive revamp and enhancement of the existing website. Rather than abandoning established assets, this engagement reviews, preserves, and builds upon the existing platform—radically improving UI/UX design, mobile responsiveness, sector-specific landing pages, structured case study management, quarterly newsletter distribution, staff LinkedIn content integration, technical SEO/AEO architecture, and direct API synchronization with the company\'s custom Enterprise CRM.',
              }),
            ],
          }),

          // SECTION 2: MANDATORY CLARIFICATIONS
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [
              new TextRun({
                text: '2. Mandatory Client Clarifications',
                bold: true,
                size: 28,
                color: '0F172A',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: '1. Custom Enterprise CRM Integration: ',
                bold: true,
                color: 'DC2626',
              }),
              new TextRun({
                text: 'The client operates a custom-made Enterprise CRM equipped with API access. The scope is strictly the technical integration of website lead capture forms with the client\'s existing custom Enterprise CRM via REST/JSON API endpoints provided by the client. Building a new CRM is explicitly excluded.',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: '2. "Store" Definition — Case Study & Project Storage: ',
                bold: true,
                color: 'DC2626',
              }),
              new TextRun({
                text: 'The client clarified that "store" does NOT mean an e-commerce store. It means a structured content storage and management system for projects and future case studies. E-commerce functionality (shopping carts, checkout, payment gateways, product purchasing) is strictly excluded.',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: '3. Major Target Industries: ',
                bold: true,
                color: 'DC2626',
              }),
              new TextRun({
                text: 'The client identified the major target industries as: Steel Structures, Marine Engineering, Oil & Gas, and Heavy Industrial Machine Manufacturing. Dedicated landing pages must be built for each of these four sectors.',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: '4. Existing Website Revamp: ',
                bold: true,
                color: 'DC2626',
              }),
              new TextRun({
                text: 'The project is an Existing Website Revamp & Enhancement. Established content, URLs, and corporate information will be preserved and upgraded rather than built ground-up independently.',
              }),
            ],
          }),

          // SECTION 3: COMMERCIAL PRICING OPTIONS
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [
              new TextRun({
                text: '3. Commercial Investment Options',
                bold: true,
                size: 28,
                color: '0F172A',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'OPTION A — CLIENT PROVIDES CONTENT & ASSETS (₹1,00,000 INR)\n',
                bold: true,
                size: 22,
                color: '0F172A',
              }),
              new TextRun({
                text: 'Al Nawras Steel ME provides all finalized copy, industry texts, service details, project descriptions, high-res photos, and corporate material. Developer executes UI/UX redesign, frontend development, CMS setup, CRM API integration, SEO/AEO, analytics, QA, and deployment.',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'OPTION B — CONTENT STRUCTURING & PREPARATION INCLUDED (₹1,25,000 INR) — RECOMMENDED\n',
                bold: true,
                size: 22,
                color: 'DC2626',
              }),
              new TextRun({
                text: 'Includes everything in Option A PLUS comprehensive review of existing website content, content structuring and rewriting for sector landing pages, case study organization, newsletter formatting, content migration assistance, and professional presentation formatting.',
              }),
            ],
          }),

          // SECTION 4: COST BREAKDOWN TABLE
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [
              new TextRun({
                text: '4. Itemized Cost Breakdown (Option B — ₹1,25,000 INR)',
                bold: true,
                size: 28,
                color: '0F172A',
              }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  createCell('Deliverable Module', true, false, 30),
                  createCell('Scope Description', true, false, 50),
                  createCell('Investment (INR)', true, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('01. UI/UX Redesign & Design System', false, false, 30),
                  createCell('Industrial corporate visual redesign, typography system, color tokens, responsive navigation.', false, false, 50),
                  createCell('₹25,000', false, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('02. Existing Website Frontend Revamp', false, false, 30),
                  createCell('Next.js 14 App Router migration, homepage layout revamp, stats bar, about section.', false, false, 50),
                  createCell('₹28,000', false, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('03. Industry & Service Pages', false, false, 30),
                  createCell('4 sector landing pages (Steel, Marine, Oil & Gas, Heavy Industrial) + 12 service catalog pages.', false, false, 50),
                  createCell('₹12,000', false, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('04. Case Study Management System', false, false, 30),
                  createCell('Projects database, case study listing, detail page architecture, CMS editor.', false, false, 50),
                  createCell('₹10,000', false, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('05. Newsletter, Insights & LinkedIn', false, false, 30),
                  createCell('Quarterly newsletter archive, PDF download tracking, CMS LinkedIn highlights.', false, false, 50),
                  createCell('₹6,000', false, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('06. Enterprise CRM API Integration', false, false, 30),
                  createCell('Decoupled CRM API proxy, PostgreSQL lead queue (PENDING/SYNCED/FAILED), retry worker, audit log.', false, false, 50),
                  createCell('₹12,000', false, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('07. Analytics & Tracking Setup', false, false, 30),
                  createCell('Google Analytics 4 event tracking, Google Search Console verification, LinkedIn Insight Tag.', false, false, 50),
                  createCell('₹6,000', false, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('08. Technical SEO & AEO Architecture', false, false, 30),
                  createCell('Dynamic sitemap generator, robots.txt, canonical URLs, Schema.org JSON-LD data.', false, false, 50),
                  createCell('₹9,000', false, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('09. Responsive & Performance', false, false, 30),
                  createCell('Core Web Vitals optimization, image compression, WCAG accessibility standards.', false, false, 50),
                  createCell('₹5,000', false, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('10. QA, Deployment & Support', false, false, 30),
                  createCell('End-to-end quotation smoke testing, server setup, SSL, 30-day post-launch warranty.', false, false, 50),
                  createCell('₹12,000', false, false, 20),
                ],
              }),
              new TableRow({
                children: [
                  createCell('TOTAL COMMERCIAL INVESTMENT (RECOMMENDED PACKAGE B)', false, true, 80),
                  createCell('₹1,25,000 INR', false, true, 20),
                ],
              }),
            ],
          }),

          new Paragraph({ text: '' }),

          // SECTION 5: PAYMENT SCHEDULE
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [
              new TextRun({
                text: '5. Payment Schedule & Terms',
                bold: true,
                size: 28,
                color: '0F172A',
              }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  createCell('Milestone', true, false, 20),
                  createCell('Deliverable Trigger', true, false, 50),
                  createCell('Percentage', true, false, 15),
                  createCell('Amount (INR)', true, false, 15),
                ],
              }),
              new TableRow({
                children: [
                  createCell('Milestone 1', false, false, 20),
                  createCell('Project Commencement & Contract Signing', false, false, 50),
                  createCell('40%', false, false, 15),
                  createCell('₹50,000', false, false, 15),
                ],
              }),
              new TableRow({
                children: [
                  createCell('Milestone 2', false, false, 20),
                  createCell('UI/UX Design System Approval & Core Build', false, false, 50),
                  createCell('30%', false, false, 15),
                  createCell('₹37,500', false, false, 15),
                ],
              }),
              new TableRow({
                children: [
                  createCell('Milestone 3', false, false, 20),
                  createCell('Feature Completion (CMS, Sector Pages, CRM) & UAT', false, false, 50),
                  createCell('20%', false, false, 15),
                  createCell('₹25,000', false, false, 15),
                ],
              }),
              new TableRow({
                children: [
                  createCell('Milestone 4', false, false, 20),
                  createCell('Final QA, Deployment & Launch Sign-Off', false, false, 50),
                  createCell('10%', false, false, 15),
                  createCell('₹12,500', false, false, 15),
                ],
              }),
            ],
          }),

          new Paragraph({ text: '' }),

          // SECTION 6: FORMAL SIGN-OFF
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [
              new TextRun({
                text: '6. Scope Exclusions & Acceptance Sign-Off',
                bold: true,
                size: 28,
                color: '0F172A',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'Scope Exclusions: Domain purchase, third-party server fees, internal CRM modification, third-party API subscription fees, professional photo/video shoots, multi-language translation, and e-commerce shopping carts/checkout.\n\n',
              }),
              new TextRun({
                text: 'Includes 30 days of complimentary post-launch technical warranty. Quotation valid for 15 days from issue date.',
              }),
            ],
          }),
          new Paragraph({ text: '' }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'PREPARED BY: Antigravity Technical Engineering Team   |   ACCEPTED BY: Al Nawras Steel Middle East FZC',
                bold: true,
                color: '0F172A',
              }),
            ],
          }),
        ],
      },
    ],
  });

  const docxPath = path.join(process.cwd(), 'AL_NAWRAS_STEEL_QUOTATION_AND_PROPOSAL.docx');
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(docxPath, buffer);
  console.log(`Microsoft Word document successfully created at: ${docxPath}`);
};

generateDocx();
