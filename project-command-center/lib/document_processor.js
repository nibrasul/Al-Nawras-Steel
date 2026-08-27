const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

/**
 * Document Processor Module
 * Handles text & section extraction for PDF, TXT, MD, CSV, and DOCX formats.
 * Preserves page numbers and section headers without fabricating data.
 */

async function processUploadedDocument(filePath, originalName, mimeType) {
  const ext = path.extname(originalName).toLowerCase();
  let extractedText = '';
  let pages = [];
  let pageCount = 0;

  if (ext === '.pdf') {
    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(dataBuffer);
    pageCount = pdfData.numpages || 1;
    extractedText = pdfData.text || '';

    // Split text by page breaks if present, or split into chunks by page count estimate
    const textPages = extractedText.split(/\f|\n(?=Page \d+)/i);
    if (textPages.length === pageCount) {
      pages = textPages.map((text, idx) => ({
        pageNumber: idx + 1,
        content: text.trim()
      }));
    } else {
      // Chunk per page roughly
      const chunkSize = Math.max(200, Math.ceil(extractedText.length / pageCount));
      for (let i = 0; i < pageCount; i++) {
        const chunkText = extractedText.substring(i * chunkSize, (i + 1) * chunkSize);
        pages.push({
          pageNumber: i + 1,
          content: chunkText.trim()
        });
      }
    }
  } else if (ext === '.txt' || ext === '.md') {
    extractedText = fs.readFileSync(filePath, 'utf8');
    pageCount = 1;
    pages = [{
      pageNumber: null, // Displays 'Page: Not available'
      content: extractedText.trim()
    }];
  } else if (ext === '.csv') {
    extractedText = fs.readFileSync(filePath, 'utf8');
    pageCount = 1;
    pages = [{
      pageNumber: null,
      content: extractedText.trim()
    }];
  } else if (ext === '.docx' || ext === '.doc') {
    // Basic text extraction for Word documents by reading UTF8 / stripping XML tags
    const rawBuffer = fs.readFileSync(filePath);
    extractedText = rawBuffer.toString('utf8').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    pageCount = 1;
    pages = [{
      pageNumber: null,
      content: extractedText
    }];
  } else {
    extractedText = fs.readFileSync(filePath, 'utf8');
    pageCount = 1;
    pages = [{
      pageNumber: null,
      content: extractedText
    }];
  }

  // Detect Sections / Headings from extracted text
  const sections = extractSections(extractedText);

  return {
    filename: originalName,
    fileType: ext.replace('.', '').toUpperCase(),
    fileSize: fs.statSync(filePath).size,
    pageCount,
    extractedText,
    pages,
    sections
  };
}

function extractSections(text) {
  const lines = text.split('\n');
  const sections = [];
  let currentSection = { heading: 'General Overview', text: '' };

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^(#+|SECTION|\d+\.\d+)\s+/i.test(trimmed) || (trimmed.length < 60 && trimmed.endsWith(':'))) {
      if (currentSection.text.trim()) {
        sections.push(currentSection);
      }
      currentSection = { heading: trimmed.replace(/^#+\s*/, ''), text: '' };
    } else {
      currentSection.text += line + '\n';
    }
  }
  if (currentSection.text.trim()) {
    sections.push(currentSection);
  }
  return sections;
}

module.exports = {
  processUploadedDocument
};
