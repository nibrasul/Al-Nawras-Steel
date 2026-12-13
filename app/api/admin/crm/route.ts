import { getAdminSessionFromRequest, unauthorizedAdminResponse } from '@/lib/auth/session';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { processLeadQueue } from '@/lib/crm/queue';

export async function GET(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const syncLogs = await prisma.cRMSyncLog.findMany({
      take: 50,
      orderBy: { createdAt: 'desc' },
      include: {
        lead: true,
      },
    });

    const fieldMappings = await prisma.cRMFieldMapping.findMany({
      orderBy: { websiteField: 'asc' },
    });

    const stats = {
      pending: await prisma.lead.count({ where: { status: 'PENDING' } }),
      processing: await prisma.lead.count({ where: { status: 'PROCESSING' } }),
      synced: await prisma.lead.count({ where: { status: 'SYNCED' } }),
      failed: await prisma.lead.count({ where: { status: 'FAILED' } }),
    };

    return NextResponse.json({
      success: true,
      stats,
      syncLogs,
      fieldMappings,
    });
  } catch (error: any) {
    console.error('[API Admin CRM GET Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch CRM logs and health status.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const body = await request.json();
    const { action, leadId } = body;

    if (action === 'retry' && leadId) {
      const success = await processLeadQueue(leadId);
      return NextResponse.json({
        success,
        message: success ? 'Lead re-synced successfully with CRM.' : 'CRM sync retry failed.',
      });
    }

    return NextResponse.json({ success: false, error: 'Invalid CRM action.' }, { status: 400 });
  } catch (error: any) {
    console.error('[API Admin CRM POST Error]:', error);
    return NextResponse.json({ success: false, error: 'Internal server error processing CRM action.' }, { status: 500 });
  }
}
