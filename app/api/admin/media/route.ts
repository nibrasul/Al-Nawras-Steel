import { getAdminSessionFromRequest, unauthorizedAdminResponse } from '@/lib/auth/session';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const { searchParams } = new URL(request.url);
    const folder = searchParams.get('folder') || undefined;

    const mediaItems = await prisma.media.findMany({
      where: folder ? { folder } : undefined,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: mediaItems });
  } catch (error: any) {
    console.error('[API Admin Media GET Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch media assets.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const body = await request.json();
    const { filename, url, mimeType, size, folder, altText, caption } = body;

    if (!filename || !url) {
      return NextResponse.json({ success: false, error: 'Filename and URL are mandatory.' }, { status: 400 });
    }

    const newMedia = await prisma.media.create({
      data: {
        filename: filename.trim(),
        url: url.trim(),
        mimeType: mimeType || 'image/jpeg',
        size: size || 0,
        folder: folder || 'uploads',
        altText: altText ? altText.trim() : null,
        caption: caption ? caption.trim() : null,
      },
    });

    return NextResponse.json({ success: true, data: newMedia }, { status: 201 });
  } catch (error: any) {
    console.error('[API Admin Media POST Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to create media record.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'Media ID is required.' }, { status: 400 });
    }

    await prisma.media.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Media asset deleted successfully.' });
  } catch (error: any) {
    console.error('[API Admin Media DELETE Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete media asset.' }, { status: 500 });
  }
}
