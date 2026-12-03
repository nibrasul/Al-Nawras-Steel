import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;

function getMasterKey(): Buffer {
  const secret =
    process.env.ENCRYPTION_KEY ||
    process.env.JWT_SECRET ||
    'al-nawras-steel-default-dev-secret-change-in-prod';
  return crypto.createHash('sha256').update(secret).digest();
}

/**
 * Encrypts plaintext using AES-256-GCM with a random 96-bit IV.
 * Output format: enc:v1:<iv_base64>:<authTag_base64>:<ciphertext_base64>
 */
export function encryptText(plaintext: string): string {
  const key = getMasterKey();
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `enc:v1:${iv.toString('base64url')}:${authTag.toString('base64url')}:${encrypted.toString('base64url')}`;
}

/**
 * Decrypts an AES-256-GCM payload produced by encryptText.
 * Returns null if authentication fails or format is invalid.
 */
export function decryptText(payload: string): string | null {
  try {
    if (!payload || !payload.startsWith('enc:v1:')) return null;
    const parts = payload.split(':');
    if (parts.length !== 5) return null;

    const [, , ivB64, tagB64, dataB64] = parts;
    const key = getMasterKey();
    const iv = Buffer.from(ivB64, 'base64url');
    const authTag = Buffer.from(tagB64, 'base64url');
    const encrypted = Buffer.from(dataB64, 'base64url');

    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(authTag);
    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
    return decrypted.toString('utf8');
  } catch {
    return null;
  }
}

export interface SessionPayload {
  userId: string;
  role: string;
  exp: number;
}

export function createEncryptedSessionToken(
  userId: string,
  role: string,
  ttlMs = 1000 * 60 * 60 * 24
): string {
  const payload: SessionPayload = {
    userId,
    role,
    exp: Date.now() + ttlMs,
  };
  return encryptText(JSON.stringify(payload));
}

export function verifyEncryptedSessionToken(token: string): SessionPayload | null {
  const decrypted = decryptText(token);
  if (!decrypted) return null;
  try {
    const parsed = JSON.parse(decrypted) as SessionPayload;
    if (!parsed.userId || !parsed.exp || Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
