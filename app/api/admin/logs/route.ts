import { getAdminSessionFromRequest, unauthorizedAdminResponse } from '@/lib/auth/session';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const logs = await prisma.auditLog.findMany({
      take: 100,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });

    return NextResponse.json({ success: true, logs });
  } catch (error) {
    console.error('[API Admin Logs GET Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch employee activity logs.' }, { status: 500 });
  }
}
