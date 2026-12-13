import { getAdminSessionFromRequest, unauthorizedAdminResponse } from '@/lib/auth/session';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { processLeadQueue } from '@/lib/crm/queue';

export async function GET(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
    return NextResponse.json({ success: true, leads });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch lead queue' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const { leadId } = await request.json();
    if (!leadId) {
      return NextResponse.json({ success: false, error: 'Lead ID required' }, { status: 400 });
    }
    const success = await processLeadQueue(leadId);
    return NextResponse.json({ success, message: success ? 'Lead re-synced to CRM' : 'CRM sync retry failed' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Error re-syncing lead' }, { status: 500 });
  }
}
