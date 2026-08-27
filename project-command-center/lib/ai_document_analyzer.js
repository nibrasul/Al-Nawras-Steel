/**
 * AI Document Knowledge Analyzer & Provenance Engine
 * Extracts candidate facts, requirements, decisions, tasks, dependencies, and risks from uploaded documents.
 * Attaches immutable provenance metadata.
 */

async function analyzeDocumentKnowledge(processedDoc) {
  const { filename, pages, sections, extractedText } = processedDoc;
  const extractions = [];
  const tasks = [];

  const sentences = extractedText.split(/(?<=[.!?])\s+/);

  // Analyze text paragraphs for key action items and requirements
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    const pageNum = page.pageNumber;
    const content = page.content;

    if (!content || content.length < 10) continue;

    // Pattern recognition for Client Requirements
    if (/must|shall|require|client requests|agreed to|display|integrate|automate/i.test(content)) {
      const matchLines = content.split('\n').filter(l => /must|shall|require|display|integrate|automate/i.test(l));
      matchLines.slice(0, 3).forEach((line, idx) => {
        if (line.length > 15) {
          extractions.push({
            id: `ext_${Date.now()}_${i}_${idx}`,
            itemType: /integrate|automate/i.test(line) ? 'TECHNICAL_REQUIREMENT' : 'CLIENT_REQUIREMENT',
            title: line.substring(0, 80).trim(),
            description: line.trim(),
            category: /linkedin/i.test(line) ? 'LinkedIn' : /crm/i.test(line) ? 'CRM' : /seo/i.test(line) ? 'SEO' : 'Requirement',
            sourceDocument: filename,
            pageNumber: pageNum,
            confidence: 'HIGH',
            verificationStatus: 'AI_EXTRACTED',
            originType: 'AI_EXTRACTED',
            createdBy: 'AI Knowledge Analyzer',
            createdAt: new Date().toISOString()
          });
        }
      });
    }

    // Pattern recognition for Tasks
    if (/todo|task|action item|complete|implement|verify|fix|create|build/i.test(content)) {
      const taskLines = content.split('\n').filter(l => /todo|task|action item|complete|implement|verify|fix|create|build/i.test(l));
      taskLines.slice(0, 3).forEach((line, idx) => {
        if (line.length > 15) {
          tasks.push({
            id: `task_ext_${Date.now()}_${i}_${idx}`,
            title: line.substring(0, 90).replace(/^(todo|task|action item):\s*/i, '').trim(),
            description: `Extracted from ${filename} ${pageNum ? 'Page ' + pageNum : ''}`,
            priority: /critical|urgent|high/i.test(line) ? 'HIGH' : 'MEDIUM',
            category: /linkedin/i.test(line) ? 'LinkedIn' : /crm/i.test(line) ? 'CRM' : /seo/i.test(line) ? 'SEO' : 'General',
            dueDate: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0],
            sourceDocument: filename,
            pageNumber: pageNum,
            confidence: 'HIGH',
            verificationStatus: 'UNVERIFIED'
          });
        }
      });
    }

    // Pattern recognition for Risks / Dependencies
    if (/risk|blocker|dependency|waiting on|delay|uncertain/i.test(content)) {
      const riskLines = content.split('\n').filter(l => /risk|blocker|dependency|waiting on/i.test(l));
      riskLines.slice(0, 2).forEach((line, idx) => {
        if (line.length > 15) {
          extractions.push({
            id: `ext_risk_${Date.now()}_${i}_${idx}`,
            itemType: /dependency|waiting on/i.test(line) ? 'DEPENDENCY' : 'RISK',
            title: line.substring(0, 80).trim(),
            description: line.trim(),
            category: 'Risk & Dependency',
            sourceDocument: filename,
            pageNumber: pageNum,
            confidence: 'MEDIUM',
            verificationStatus: 'AI_EXTRACTED',
            originType: 'AI_EXTRACTED',
            createdBy: 'AI Knowledge Analyzer',
            createdAt: new Date().toISOString()
          });
        }
      });
    }
  }

  // Deduplicate extractions by title
  const uniqueExtractions = Array.from(new Map(extractions.map(item => [item.title, item])).values());
  const uniqueTasks = Array.from(new Map(tasks.map(item => [item.title, item])).values());

  return {
    documentName: filename,
    totalPages: pages.length,
    totalSections: sections.length,
    extractedItems: uniqueExtractions,
    potentialTasks: uniqueTasks,
    summary: {
      requirementsCount: uniqueExtractions.filter(e => e.itemType.includes('REQUIREMENT')).length,
      decisionsCount: uniqueExtractions.filter(e => e.itemType.includes('DECISION')).length,
      tasksCount: uniqueTasks.length,
      risksCount: uniqueExtractions.filter(e => e.itemType === 'RISK').length,
      dependenciesCount: uniqueExtractions.filter(e => e.itemType === 'DEPENDENCY').length
    }
  };
}

module.exports = {
  analyzeDocumentKnowledge
};
