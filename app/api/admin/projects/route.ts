import { getAdminSessionFromRequest, unauthorizedAdminResponse } from '@/lib/auth/session';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        industry: true,
        service: true,
      },
    });

    return NextResponse.json({ success: true, data: projects });
  } catch (error: any) {
    console.error('[API Projects GET Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch project catalogue.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const body = await request.json();
    const {
      title,
      slug,
      category,
      client,
      location,
      year,
      description,
      scope,
      imageUrl,
      featured,
      published,
      industryId,
      serviceId,
    } = body;

    if (!title || !slug || !category || !description) {
      return NextResponse.json({ success: false, error: 'Title, slug, category, and description are required.' }, { status: 400 });
    }

    const newProject = await prisma.project.create({
      data: {
        title: title.trim(),
        slug: slug.trim().toLowerCase(),
        category: category.trim(),
        client: client ? client.trim() : null,
        location: location ? location.trim() : null,
        year: year ? Number(year) : null,
        description: description.trim(),
        scope: scope ? scope.trim() : null,
        imageUrl: imageUrl ? imageUrl.trim() : null,
        featured: Boolean(featured),
        published: published !== undefined ? Boolean(published) : true,
        industryId: industryId || null,
        serviceId: serviceId || null,
      },
    });

    return NextResponse.json({ success: true, data: newProject }, { status: 201 });
  } catch (error: any) {
    console.error('[API Projects POST Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to create project.' }, { status: 500 });
  }
}
