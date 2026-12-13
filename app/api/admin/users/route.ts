import { getAdminSessionFromRequest, unauthorizedAdminResponse } from '@/lib/auth/session';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { hashPassword, getAdminUserIdFromRequest, recordAuditLog } from '@/lib/auth/session';

const VALID_ROLES = ['SUPER_ADMIN', 'CONTENT_MANAGER', 'LEAD_MANAGER', 'SALES', 'SEO_MANAGER'] as const;

export async function GET(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        _count: {
          select: { auditLogs: true },
        },
      },
    });

    return NextResponse.json({ success: true, users });
  } catch (error) {
    console.error('[API Admin Users GET Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to load admin users.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const { name, email, password, role } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and password are required.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) {
      return NextResponse.json(
        { success: false, error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const assignedRole = VALID_ROLES.includes(role) ? role : 'CONTENT_MANAGER';
    const passwordHash = await hashPassword(password);

    const created = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        passwordHash,
        role: assignedRole,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    const actorId = getAdminUserIdFromRequest(request);
    await recordAuditLog(
      actorId,
      'GRANT_ADMIN_ACCESS',
      `Granted ${assignedRole} access to ${created.name} (${created.email}).`
    );

    return NextResponse.json({ success: true, user: created }, { status: 201 });
  } catch (error) {
    console.error('[API Admin Users POST Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to create admin user.' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const { id, role } = await request.json();
    if (!id || !VALID_ROLES.includes(role)) {
      return NextResponse.json({ success: false, error: 'Valid user id and role required.' }, { status: 400 });
    }

    const updated = await prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, name: true, email: true, role: true },
    });

    const actorId = getAdminUserIdFromRequest(request);
    await recordAuditLog(
      actorId,
      'UPDATE_USER_ROLE',
      `Updated role for ${updated.email} to ${updated.role}.`
    );

    return NextResponse.json({ success: true, user: updated });
  } catch (error) {
    console.error('[API Admin Users PATCH Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to update user role.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!getAdminSessionFromRequest(request)) return unauthorizedAdminResponse();
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'User ID required.' }, { status: 400 });
    }

    const actorId = getAdminUserIdFromRequest(request);
    if (actorId === id) {
      return NextResponse.json(
        { success: false, error: 'You cannot revoke your own active session account.' },
        { status: 400 }
      );
    }

    const target = await prisma.user.findUnique({ where: { id }, select: { email: true, role: true } });
    if (!target) {
      return NextResponse.json({ success: false, error: 'User not found.' }, { status: 404 });
    }

    await prisma.user.delete({ where: { id } });

    await recordAuditLog(
      actorId,
      'REVOKE_ADMIN_ACCESS',
      `Revoked admin access for ${target.email} (${target.role}).`
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[API Admin Users DELETE Error]:', error);
    return NextResponse.json({ success: false, error: 'Failed to remove user.' }, { status: 500 });
  }
}
