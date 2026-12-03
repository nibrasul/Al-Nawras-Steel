import { prisma } from '@/lib/db';
import { DefaultCRMAdapter, LeadPayload } from './adapter';
import { encryptText } from '@/lib/crypto/cipher';

const crmAdapter = new DefaultCRMAdapter();

export async function processLeadQueue(leadId: string): Promise<boolean> {
  const lead = await prisma.lead.findUnique({
    where: { id: leadId },
  });

  if (!lead) return false;

  // Set lead status to PROCESSING
  await prisma.lead.update({
    where: { id: leadId },
    data: { status: 'PROCESSING' },
  });

  const payload: LeadPayload = {
    id: lead.id,
    firstName: lead.firstName,
    lastName: lead.lastName,
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
    jobTitle: lead.jobTitle,
    industry: lead.industry,
    service: lead.service,
    product: lead.product,
    message: lead.message,
    source: lead.source,
    utmSource: lead.utmSource,
    utmMedium: lead.utmMedium,
    utmCampaign: lead.utmCampaign,
    createdAt: lead.createdAt,
  };

  const result = await crmAdapter.syncLead(payload);

  // Write encrypted audit log to CRMSyncLog (AES-256-GCM at rest)
  await prisma.cRMSyncLog.create({
    data: {
      leadId: lead.id,
      endpoint: process.env.CRM_API_URL || 'STAGING_MOCK_ENDPOINT',
      status: result.success ? 200 : 500,
      request: encryptText(JSON.stringify(payload)),
      response: encryptText(JSON.stringify(result)),
      error: result.error || null,
    },
  });

  if (result.success) {
    await prisma.lead.update({
      where: { id: leadId },
      data: {
        status: 'SYNCED',
        crmId: result.crmId,
        syncError: null,
      },
    });
    return true;
  } else {
    await prisma.lead.update({
      where: { id: leadId },
      data: {
        status: 'FAILED',
        syncError: result.error || 'Unknown CRM error',
        retryCount: lead.retryCount + 1,
      },
    });
    return false;
  }
}
