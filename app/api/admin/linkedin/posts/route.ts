import { getAdminSessionFromRequest, unauthorizedAdminResponse } from '@/lib/auth/session';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const posts = await prisma.linkedInHighlight.findMany({
      orderBy: [
        { featured: 'desc' },
        { displayOrder: 'asc' },
        { publishedDate: 'desc' },
      ],
    });
    return NextResponse.json({ success: true, posts });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!getAdminSessionFromRequest(req)) return unauthorizedAdminResponse();
  try {
    const body = await req.json();
    const { author, position, postExcerpt, publishedDate, imageUrl, postUrl, category, featured, displayOrder } = body;

    if (!author || !position || !postExcerpt || !postUrl) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const newPost = await prisma.linkedInHighlight.create({
      data: {
        author,
        position,
        postExcerpt,
        publishedDate: publishedDate ? new Date(publishedDate) : new Date(),
        imageUrl: imageUrl || null,
        postUrl,
        category: category || 'General',
        featured: Boolean(featured),
        displayOrder: Number(displayOrder) || 0,
      },
    });

    return NextResponse.json({ success: true, post: newPost });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  if (!getAdminSessionFromRequest(req)) return unauthorizedAdminResponse();
  try {
    const body = await req.json();
    const { id, author, position, postExcerpt, publishedDate, imageUrl, postUrl, category, featured, displayOrder } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'Post ID required' }, { status: 400 });
    }

    const updated = await prisma.linkedInHighlight.update({
      where: { id },
      data: {
        author,
        position,
        postExcerpt,
        publishedDate: publishedDate ? new Date(publishedDate) : undefined,
        imageUrl,
        postUrl,
        category,
        featured: featured !== undefined ? Boolean(featured) : undefined,
        displayOrder: displayOrder !== undefined ? Number(displayOrder) : undefined,
      },
    });

    return NextResponse.json({ success: true, post: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  if (!getAdminSessionFromRequest(req)) return unauthorizedAdminResponse();
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'Post ID required' }, { status: 400 });
    }

    await prisma.linkedInHighlight.delete({ where: { id } });
    return NextResponse.json({ success: true, message: 'Post deleted' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
