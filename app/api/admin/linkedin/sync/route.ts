import { getAdminSessionFromRequest, unauthorizedAdminResponse } from '@/lib/auth/session';
import { NextResponse } from 'next/server';
import { syncLinkedInOrganizationPosts } from '@/lib/linkedin/api';

export async function POST(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const result = await syncLinkedInOrganizationPosts();
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      message: `Sync operation failed: ${err.message || 'Unknown error'}`,
    }, { status: 500 });
  }
}
