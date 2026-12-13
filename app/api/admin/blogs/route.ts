import { getAdminSessionFromRequest, unauthorizedAdminResponse } from '@/lib/auth/session';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getAdminUserIdFromRequest, recordAuditLog } from '@/lib/auth/session';

export async function GET(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const posts = await prisma.blogPost.findMany({
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    });
    return NextResponse.json({ success: true, posts });
  } catch (error) {
    console.error('[API Admin Blogs GET Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to load blog posts.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const body = await request.json();
    const { title, slug, excerpt, content, category, authorName, coverImage, published } = body;

    if (!title || !excerpt || !content) {
      return NextResponse.json(
        { success: false, error: 'Title, excerpt, and content are required.' },
        { status: 400 }
      );
    }

    const cleanSlug = (slug || title)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const post = await prisma.blogPost.create({
      data: {
        title: title.trim(),
        slug: cleanSlug,
        excerpt: excerpt.trim(),
        content: content.trim(),
        category: category?.trim() || 'Engineering',
        authorName: authorName?.trim() || 'Al Nawras Steel ME',
        coverImage: coverImage?.trim() || null,
        published: published !== undefined ? Boolean(published) : true,
      },
    });

    const actorId = getAdminUserIdFromRequest(request);
    await recordAuditLog(actorId, 'CREATE_BLOG_POST', `Created blog post "${post.title}" (${post.slug}).`);

    return NextResponse.json({ success: true, post }, { status: 201 });
  } catch (error: any) {
    console.error('[API Admin Blogs POST Error]:', error);
    return NextResponse.json(
      { success: false, error: error?.code === 'P2002' ? 'A blog post with this slug already exists.' : 'Failed to create blog post.' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const body = await request.json();
    const { id, title, excerpt, content, category, authorName, coverImage, published } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'Blog post ID required.' }, { status: 400 });
    }

    const updated = await prisma.blogPost.update({
      where: { id },
      data: {
        ...(title !== undefined ? { title: title.trim() } : {}),
        ...(excerpt !== undefined ? { excerpt: excerpt.trim() } : {}),
        ...(content !== undefined ? { content: content.trim() } : {}),
        ...(category !== undefined ? { category: category.trim() } : {}),
        ...(authorName !== undefined ? { authorName: authorName.trim() } : {}),
        ...(coverImage !== undefined ? { coverImage: coverImage?.trim() || null } : {}),
        ...(published !== undefined ? { published: Boolean(published) } : {}),
      },
    });

    const actorId = getAdminUserIdFromRequest(request);
    await recordAuditLog(actorId, 'UPDATE_BLOG_POST', `Updated blog post "${updated.title}".`);

    return NextResponse.json({ success: true, post: updated });
  } catch (error) {
    console.error('[API Admin Blogs PUT Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to update blog post.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Blog post ID required.' }, { status: 400 });
    }

    const deleted = await prisma.blogPost.delete({ where: { id } });
    const actorId = getAdminUserIdFromRequest(request);
    await recordAuditLog(actorId, 'DELETE_BLOG_POST', `Deleted blog post "${deleted.title}".`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[API Admin Blogs DELETE Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete blog post.' }, { status: 500 });
  }
}
