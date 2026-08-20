import { prisma } from '@/lib/db';
import { DefaultCRMAdapter, LeadPayload } from './adapter';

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
