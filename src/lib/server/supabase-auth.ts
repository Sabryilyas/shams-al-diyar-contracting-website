import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import type { NextResponse } from 'next/server';
import {
  countStaff,
  findStaffByEmail,
  getDatabaseUrl,
  isDatabaseConfigured,
  touchStaffLogin,
  upsertStaff,
} from '@/lib/server/db';
import type { AdminRole } from '@/types';

export const ADMIN_SESSION_COOKIE_NAME = 'sad_admin_session';
const ADMIN_SESSION_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

export interface PublicSupabaseConfig {
  supabaseUrl: string;
  publishableKey: string;
  isConfigured: boolean;
}

export interface VerifiedSupabaseUser {
  id: string;
  email: string;
  emailVerified: boolean;
  name?: string;
  avatarUrl?: string;
}

export interface AdminSessionPayload {
  email: string;
  name: string;
  role: Exclude<AdminRole, 'disabled'>;
  avatarUrl?: string;
  authMethod: 'google' | 'credentials';
  issuedAt: number;
  expiresAt: number;
}

export type AdminAuthorizationResult =
  | { authorized: true; session: AdminSessionPayload }
  | { authorized: false; reason: string };

const globalForAuth = globalThis as unknown as {
  __sadDevSessionSecret?: string;
};

function deriveSupabaseUrlFromDatabaseUrl(): string {
  const dbUrl = getDatabaseUrl();
  if (!dbUrl) return '';
  const match = dbUrl.match(/db\.([a-z0-9-]+)\.supabase\.co/i);
  if (!match?.[1]) return '';
  return `https://${match[1]}.supabase.co`;
}

export function getSupabaseUrl(): string {
  const explicit =
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    '';
  const raw = explicit || deriveSupabaseUrlFromDatabaseUrl();
  return raw.replace(/\/+$/, '');
}

export function getSupabasePublishableKey(): string {
  return (
    process.env.SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.SUPABASE_ANON_KEY?.trim() ||
    ''
  );
}

export function getSupabaseSecretKey(): string {
  return (
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    ''
  );
}

export function getPublicSupabaseConfig(): PublicSupabaseConfig {
  const supabaseUrl = getSupabaseUrl();
  const publishableKey = getSupabasePublishableKey();
  return {
    supabaseUrl,
    publishableKey,
    isConfigured: Boolean(supabaseUrl && publishableKey),
  };
}

export function getAllowedAdminEmails(): string[] {
  const raw = process.env.ADMIN_GOOGLE_EMAILS ?? '';
  return raw
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

export async function verifySupabaseAccessToken(
  accessToken: string
): Promise<VerifiedSupabaseUser | null> {
  const token = accessToken.trim();
  if (!token) return null;

  const supabaseUrl = getSupabaseUrl();
  const apiKey = getSupabaseSecretKey() || getSupabasePublishableKey();
  if (!supabaseUrl || !apiKey) {
    return null;
  }

  const supabase = createClient(supabaseUrl, apiKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user || !data.user.email) {
    return null;
  }

  const metadata = (data.user.user_metadata ?? {}) as Record<string, unknown>;
  const emailVerified = Boolean(
    data.user.email_confirmed_at ||
      data.user.confirmed_at ||
      metadata.email_verified === true
  );

  const name =
    typeof metadata.full_name === 'string' && metadata.full_name.trim()
      ? metadata.full_name.trim()
      : typeof metadata.name === 'string' && metadata.name.trim()
        ? metadata.name.trim()
        : undefined;

  const avatarUrl =
    typeof metadata.avatar_url === 'string' && metadata.avatar_url.trim()
      ? metadata.avatar_url.trim()
      : typeof metadata.picture === 'string' && metadata.picture.trim()
        ? metadata.picture.trim()
        : undefined;

  return {
    id: data.user.id,
    email: data.user.email.trim().toLowerCase(),
    emailVerified,
    name,
    avatarUrl,
  };
}

function buildSessionPayload(
  email: string,
  role: Exclude<AdminRole, 'disabled'>,
  authMethod: 'google' | 'credentials',
  name?: string,
  avatarUrl?: string
): AdminSessionPayload {
  const issuedAt = Date.now();
  return {
    email: email.trim().toLowerCase(),
    name: name?.trim() || email.split('@')[0] || 'Admin',
    role,
    avatarUrl,
    authMethod,
    issuedAt,
    expiresAt: issuedAt + ADMIN_SESSION_TTL_SECONDS * 1000,
  };
}

/**
 * Authorizes a server-verified Supabase Google user against `ADMIN_GOOGLE_EMAILS`
 * and `admin_staff`, with zero-lockout first-owner bootstrap when `ADMIN_GOOGLE_EMAILS`
 * is empty and `admin_staff` has zero rows.
 */
export async function authorizeAdminUser(
  verifiedUser: VerifiedSupabaseUser
): Promise<AdminAuthorizationResult> {
  if (!verifiedUser.emailVerified) {
    return {
      authorized: false,
      reason: 'Google account email address is not verified.',
    };
  }

  const email = verifiedUser.email.trim().toLowerCase();
  const allowlist = getAllowedAdminEmails();
  const dbConfigured = isDatabaseConfigured();
  const existingStaff = dbConfigured ? await findStaffByEmail(email) : null;

  if (existingStaff?.role === 'disabled') {
    return {
      authorized: false,
      reason: 'This administrator account has been disabled.',
    };
  }

  if (allowlist.length > 0) {
    const inAllowlist = allowlist.includes(email);
    const activeInDb = existingStaff !== null;

    if (!inAllowlist && !activeInDb) {
      return {
        authorized: false,
        reason: 'This Google account is not authorized to access the admin console.',
      };
    }

    let effectiveRole: Exclude<AdminRole, 'disabled'> = 'admin';
    if (existingStaff) {
      effectiveRole = existingStaff.role;
    }

    if (dbConfigured) {
      if (!existingStaff && inAllowlist) {
        await upsertStaff(email, 'admin', verifiedUser.name, verifiedUser.avatarUrl);
      }
      await touchStaffLogin(email, verifiedUser.name, verifiedUser.avatarUrl);
    }

    return {
      authorized: true,
      session: buildSessionPayload(
        email,
        effectiveRole,
        'google',
        verifiedUser.name || existingStaff?.name,
        verifiedUser.avatarUrl || existingStaff?.avatarUrl
      ),
    };
  }

  // No ADMIN_GOOGLE_EMAILS configured: use admin_staff with first-owner bootstrap
  if (!dbConfigured) {
    return {
      authorized: false,
      reason:
        'Database is not configured and ADMIN_GOOGLE_EMAILS is empty. Access denied.',
    };
  }

  const totalStaff = await countStaff();
  if (totalStaff === 0) {
    const owner = await upsertStaff(
      email,
      'admin',
      verifiedUser.name,
      verifiedUser.avatarUrl
    );
    await touchStaffLogin(email, verifiedUser.name, verifiedUser.avatarUrl);

    return {
      authorized: true,
      session: buildSessionPayload(
        owner.email,
        'admin',
        'google',
        owner.name || verifiedUser.name,
        owner.avatarUrl || verifiedUser.avatarUrl
      ),
    };
  }

  if (!existingStaff) {
    return {
      authorized: false,
      reason: 'This Google account is not in the authorized admin staff list.',
    };
  }

  await touchStaffLogin(email, verifiedUser.name, verifiedUser.avatarUrl);

  return {
    authorized: true,
    session: buildSessionPayload(
      email,
      existingStaff.role as Exclude<AdminRole, 'disabled'>,
      'google',
      verifiedUser.name || existingStaff.name,
      verifiedUser.avatarUrl || existingStaff.avatarUrl
    ),
  };
}

function timingSafeStringMatch(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Optional fallback credentials check when `ADMIN_EMAIL` and `ADMIN_PASSWORD`
 * are both configured in environment variables.
 */
export async function verifyFallbackAdminCredentials(
  email: string,
  password: string
): Promise<AdminSessionPayload | null> {
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() || '';
  const configuredPassword = process.env.ADMIN_PASSWORD ?? '';
  if (!configuredEmail || !configuredPassword) {
    return null;
  }

  const normalizedInputEmail = email.trim().toLowerCase();
  if (
    !timingSafeStringMatch(normalizedInputEmail, configuredEmail) ||
    !timingSafeStringMatch(password, configuredPassword)
  ) {
    return null;
  }

  let role: Exclude<AdminRole, 'disabled'> = 'admin';
  let displayName = 'Administrator';
  let avatarUrl: string | undefined;

  if (isDatabaseConfigured()) {
    try {
      const existing = await findStaffByEmail(normalizedInputEmail);
      if (existing?.role === 'disabled') {
        return null;
      }
      if (existing) {
        role = existing.role;
        displayName = existing.name || displayName;
        avatarUrl = existing.avatarUrl;
        await touchStaffLogin(normalizedInputEmail);
      } else {
        const created = await upsertStaff(normalizedInputEmail, 'admin', displayName);
        await touchStaffLogin(created.email);
      }
    } catch {
      // Allow env-configured fallback credentials even if DB is temporarily unavailable
    }
  }

  return buildSessionPayload(
    normalizedInputEmail,
    role,
    'credentials',
    displayName,
    avatarUrl
  );
}

function getSessionSigningSecret(): string | null {
  const envSecret =
    process.env.SESSION_SECRET?.trim() ||
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    getDatabaseUrl() ||
    '';

  if (envSecret) {
    return crypto.createHash('sha256').update(`sad-session-key:${envSecret}`).digest('hex');
  }

  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  if (!globalForAuth.__sadDevSessionSecret) {
    globalForAuth.__sadDevSessionSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalForAuth.__sadDevSessionSecret;
}

export function signAdminSessionToken(payload: AdminSessionPayload): string {
  const secret = getSessionSigningSecret();
  if (!secret) {
    throw new Error(
      'Session signing secret is unavailable. Configure SESSION_SECRET or SUPABASE_SECRET_KEY.'
    );
  }

  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  return `${encodedPayload}.${signature}`;
}

export function verifyAdminSessionToken(
  token: string | undefined | null
): AdminSessionPayload | null {
  if (!token) return null;
  const secret = getSessionSigningSecret();
  if (!secret) return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  const sigBufA = Buffer.from(providedSig, 'utf8');
  const sigBufB = Buffer.from(expectedSig, 'utf8');
  if (sigBufA.length !== sigBufB.length || !crypto.timingSafeEqual(sigBufA, sigBufB)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as AdminSessionPayload;

    if (
      !parsed ||
      typeof parsed.email !== 'string' ||
      typeof parsed.expiresAt !== 'number' ||
      parsed.expiresAt <= Date.now()
    ) {
      return null;
    }

    if (
      parsed.role !== 'admin' &&
      parsed.role !== 'editor' &&
      parsed.role !== 'hr_reviewer'
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function setAdminSessionCookie(
  res: NextResponse,
  session: AdminSessionPayload
): NextResponse {
  const token = signAdminSessionToken(session);
  res.cookies.set({
    name: ADMIN_SESSION_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: ADMIN_SESSION_TTL_SECONDS,
  });
  return res;
}

export function clearAdminSessionCookie(res: NextResponse): NextResponse {
  res.cookies.set({
    name: ADMIN_SESSION_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return res;
}

export async function getAuthenticatedAdmin(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
  const session = verifyAdminSessionToken(rawToken);
  if (!session) return null;

  if (isDatabaseConfigured()) {
    try {
      const staff = await findStaffByEmail(session.email);
      if (staff?.role === 'disabled') {
        return null;
      }
      if (staff) {
        return {
          ...session,
          role: staff.role,
          name: staff.name || session.name,
          avatarUrl: staff.avatarUrl || session.avatarUrl,
        };
      }
    } catch {
      // Keep valid signed session if staff check hits a transient DB error
    }
  }

  return session;
}
