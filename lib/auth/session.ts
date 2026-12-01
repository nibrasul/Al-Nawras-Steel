import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

export function parseCookies(cookieHeader: string | null): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  cookieHeader.split(';').forEach((cookie) => {
    const [name, ...rest] = cookie.split('=');
    if (name && rest) {
      cookies[name.trim()] = decodeURIComponent(rest.join('=').trim());
    }
  });
  return cookies;
}

export function getAdminUserIdFromRequest(request: Request): string | null {
  const cookies = parseCookies(request.headers.get('cookie'));
  const token = cookies['admin_token'];
  if (!token || !token.startsWith('token_')) return null;
  const parts = token.split('_');
  return parts.length >= 3 ? parts[1] : null;
}

export async function recordAuditLog(userId: string | null, action: string, details: string) {
  try {
    let targetUserId = userId;
    if (!targetUserId) {
      const fallbackUser = await prisma.user.findFirst({ select: { id: true } });
      targetUserId = fallbackUser?.id || null;
    }
    if (!targetUserId) return;

    await prisma.auditLog.create({
      data: {
        userId: targetUserId,
        action,
        details,
      },
    });
  } catch (err) {
    console.warn('[AuditLog] Failed to record entry:', err);
  }
}
