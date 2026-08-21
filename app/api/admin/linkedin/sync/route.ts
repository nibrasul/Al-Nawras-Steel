import { NextResponse } from 'next/server';
import { syncLinkedInOrganizationPosts } from '@/lib/linkedin/api';

export async function POST() {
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
