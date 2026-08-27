const neonStore = require('./neon_store');

/**
 * Contradiction & Knowledge Conflict Engine
 * Detects conflicts between newly extracted document items and existing verified Project Memory/Decisions.
 */

async function detectKnowledgeConflicts(extractions) {
  const existingMemories = await neonStore.getMemories();
  const existingDecisions = await neonStore.getDecisions();
  const detectedConflicts = [];

  for (const item of extractions) {
    const itemTitle = (item.title || '').toLowerCase();
    const itemDesc = (item.description || '').toLowerCase();

    // Check against verified memories
    for (const mem of existingMemories) {
      if (mem.verificationStatus === 'CLIENT_CONFIRMED' || mem.clientConfirmed) {
        const memTitle = (mem.title || '').toLowerCase();
        const memContent = (mem.content || '').toLowerCase();

        // Keyword overlap check for related domain
        const isSameDomain = (
          (memTitle.includes('linkedin') && itemTitle.includes('linkedin')) ||
          (memTitle.includes('crm') && itemTitle.includes('crm')) ||
          (memTitle.includes('seo') && itemTitle.includes('seo')) ||
          (memTitle.includes('aeo') && itemTitle.includes('aeo'))
        );

        if (isSameDomain) {
          // Check for polarity / contradiction signals (e.g., confirmed vs postponed / cancelled / modified)
          const isContradictory = (
            (memContent.includes('confirm') || memContent.includes('enable')) &&
            (itemDesc.includes('postpone') || itemDesc.includes('cancel') || itemDesc.includes('disable') || itemDesc.includes('remove') || itemDesc.includes('defer'))
          ) || (
            (memContent.includes('postpone') || memContent.includes('delay')) &&
            (itemDesc.includes('immediate') || itemDesc.includes('urgent') || itemDesc.includes('now'))
          );

          if (isContradictory) {
            detectedConflicts.push({
              id: `conflict_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
              existingMemoryId: mem.id,
              existingTitle: mem.title,
              existingContent: mem.content,
              existingStatus: mem.verificationStatus,
              newExtractionId: item.id,
              newTitle: item.title,
              newContent: item.description,
              sourceDocument: item.sourceDocument,
              sourcePage: item.pageNumber,
              conflictDescription: `Existing memory "${mem.title}" (${mem.verificationStatus}) contradicts new extracted item "${item.title}" from ${item.sourceDocument}.`,
              status: 'OPEN',
              createdAt: new Date().toISOString()
            });
          }
        }
      }
    }
  }

  return detectedConflicts;
}

module.exports = {
  detectKnowledgeConflicts
};
