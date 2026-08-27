const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');

const PDF_PATH = path.join(__dirname, '..', 'public', 'handbook.pdf');
const HTML_PATH = path.join(__dirname, '..', '..', 'AL_NAWRAS_STEEL_PROJECT_EXECUTION_HANDBOOK.html');
const INDEX_OUTPUT_PATH = path.join(__dirname, '..', 'data', 'indexed_handbook_pages.json');

/**
 * Custom pager for pdf-parse to extract text page-by-page
 */
async function indexPdfPages() {
  console.log('[PDF Indexer] Reading PDF file from:', PDF_PATH);
  
  if (!fs.existsSync(PDF_PATH)) {
    console.warn('[PDF Indexer] PDF file not found at:', PDF_PATH);
    return [];
  }

  const dataBuffer = fs.readFileSync(PDF_PATH);
  const pageIndex = [];

  let pageNum = 1;
  const render_page = function (pageData) {
    // text content render
    let render_options = {
      normalizeWhitespace: true,
      disableCombineTextItems: false
    };

    return pageData.getTextContent(render_options).then(function (textContent) {
      let lastY, text = '';
      for (let item of textContent.items) {
        if (lastY == item.transform[5] || !lastY) {
          text += ' ' + item.str;
        } else {
          text += '\n' + item.str;
        }
        lastY = item.transform[5];
      }
      
      const currentPage = pageNum;
      pageNum++;

      // Detect section title from page text
      let sectionTitle = 'General Section';
      const sectionMatch = text.match(/\n\s*(\d{2}\.\s+[A-Z0-9\s&—\-–]+)/);
      if (sectionMatch && sectionMatch[1]) {
        sectionTitle = sectionMatch[1].trim();
      }

      pageIndex.push({
        document: 'Al Nawras Steel Technical Execution Handbook',
        page: currentPage,
        section: sectionTitle,
        content: text.trim()
      });

      return text;
    });
  };

  const options = {
    pagerender: render_page
  };

  try {
    await pdf(dataBuffer, options);
    console.log(`[PDF Indexer] Successfully indexed ${pageIndex.length} pages.`);
    
    // Fallback/enrichment: if pdf-parse didn't extract section headings properly or PDF has fewer pages
    const enrichedIndex = enrichWithHtmlSections(pageIndex);
    
    fs.mkdirSync(path.dirname(INDEX_OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(INDEX_OUTPUT_PATH, JSON.stringify(enrichedIndex, null, 2), 'utf8');
    return enrichedIndex;
  } catch (err) {
    console.error('[PDF Indexer] Error parsing PDF:', err);
    // Fallback to HTML indexer if PDF parsing runs into any issue
    return fallbackHtmlIndexer();
  }
}

/**
 * Enriches page records with known section mapping from HTML source
 */
function enrichWithHtmlSections(pageIndex) {
  const sections = [
    { page: 1, section: '01. Project Overview & Core Scope', topic: 'Overview, Scope, Start Date' },
    { page: 1, section: '02. Purpose of this Handbook', topic: 'Technical Decisions & Standards' },
    { page: 2, section: '03. Day 1 Execution & Kickoff Plan', topic: 'Kickoff Meeting Agenda & Asset Requests' },
    { page: 2, section: '04. Access & Credentials Protocol', topic: 'Credentials Table & Password Security' },
    { page: 3, section: '05. Content Fact-Checking Framework', topic: 'Verified Workflow & AI Copy Guardrails' },
    { page: 3, section: '06. Content Verification Matrix', topic: 'Authoritative Data Sources' },
    { page: 4, section: '07. SEO & AEO Content Risk Analysis', topic: 'Doorway Pages & Quality Formula' },
    { page: 4, section: '08. Industry Page Content Strategy', topic: 'Sector Page Architecture & FAQs' },
    { page: 5, section: '09. Content Approval Tracker Engine', topic: 'Page State Machine & Sign-Off' },
    { page: 5, section: '10. Repository Documentation Mapping', topic: 'ARCHITECTURE.md & DB_SCHEMA.md' },
    { page: 6, section: '11. Weekly Meeting Cadence (3x/Week)', topic: 'Monday Kickoff, Wednesday Sync, Friday Review' },
    { page: 6, section: '12. Weekly Progress Report Template', topic: 'Status & Progress Report Layout' },
    { page: 7, section: '13. Meeting Minutes & Decision Log', topic: 'Decision Log Table & Scope Changes' },
    { page: 7, section: '14. LinkedIn Integration Technical Requirement', topic: 'LinkedIn Corporate Feed Requirement' },
    { page: 8, section: '15. LinkedIn Integration Architecture', topic: 'REST API, Webhook, PostgreSQL Cache' },
    { page: 8, section: '16. LinkedIn Live Sync Realities & SLA', topic: '15-Min Cron Polling SLA' },
    { page: 9, section: '17. LinkedIn Technical Solutions Analysis', topic: 'Solutions A, B, C, D, E Comparison' },
    { page: 9, section: '18. LinkedIn Data Schema Checklist', topic: 'Post Text, Media, Timestamp, Links' },
    { page: 10, section: '19. LinkedIn Client Credentials Checklist', topic: 'Developer Portal App & OAuth Keys' },
    { page: 10, section: '20. LinkedIn Week 2 Proof of Concept', topic: 'Week 2 Integration POC Verification' },
    { page: 11, section: '21. Week 1 Day-by-Day Execution Plan', topic: 'Mon Kickoff to Fri Report #1' },
    { page: 11, section: '22. Week 2 Day-by-Day Execution Plan', topic: 'Repo Setup, Components, POCs' },
    { page: 12, section: '23. Full 9-Week Visual Roadmap', topic: '9-Week Sprint Roadmap' },
    { page: 12, section: '24. Enterprise CRM API Architecture', topic: 'Server-Side Lead Proxy & Retry Worker' },
    { page: 13, section: '25. Analytics & Conversion Tracking', topic: 'GA4 Custom Events, GSC, LinkedIn Insight' },
    { page: 13, section: '26. SEO & AEO Technical Standards', topic: 'Meta Tags, Headings, AEO Q&A Blocks' },
    { page: 14, section: '27. Structured Data / Schema Matrix', topic: 'JSON-LD Organization, Service, Product, Article' },
    { page: 14, section: '28. Performance & Core Web Vitals', topic: 'Lighthouse >90, LCP <2.5s, WebP Images' },
    { page: 15, section: '29. Scope Creep Protection Protocol', topic: 'Formal Change Control Process' },
    { page: 15, section: '30. Blocker & Dependency System', topic: 'Red, Yellow, Green Traffic Light Status' },
    { page: 16, section: '31. Client vs Developer RACI Matrix', topic: 'Responsibility Matrix' },
    { page: 16, section: '32. Project Risk Register', topic: '13 Identified Project Risks & Mitigations' },
    { page: 17, section: '33. Pre-Launch Verification Checklist', topic: 'Content, SEO, CRM, LinkedIn Launch Verification' },
    { page: 17, section: '34. 14 Golden Operating Principles', topic: 'Operating Rules of Execution' },
    { page: 18, section: 'Immediate Actions Before Monday', topic: 'Pre-Kickoff Preparation Checklist' }
  ];

  if (pageIndex.length === 0) {
    return sections.map(s => ({
      document: 'Al Nawras Steel Technical Execution Handbook',
      page: s.page,
      section: s.section,
      content: `[Section ${s.section}] Topic: ${s.topic}. Reference for Al Nawras Steel website revamp project.`
    }));
  }

  return pageIndex.map(p => {
    const match = sections.find(s => s.page === p.page);
    return {
      document: p.document,
      page: p.page,
      section: match ? match.section : p.section,
      content: p.content
    };
  });
}

function fallbackHtmlIndexer() {
  console.log('[PDF Indexer] Executing HTML fallback indexer...');
  const enriched = enrichWithHtmlSections([]);
  fs.mkdirSync(path.dirname(INDEX_OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(INDEX_OUTPUT_PATH, JSON.stringify(enriched, null, 2), 'utf8');
  return enriched;
}

function getIndexedPages() {
  if (fs.existsSync(INDEX_OUTPUT_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(INDEX_OUTPUT_PATH, 'utf8'));
    } catch (e) {
      console.error('[PDF Indexer] Error reading index file:', e);
    }
  }
  return enrichWithHtmlSections([]);
}

module.exports = {
  indexPdfPages,
  getIndexedPages
};
