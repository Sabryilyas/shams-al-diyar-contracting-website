import crypto from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { isDatabaseConfigured } from '@/lib/server/db';
import { getAuthenticatedAdmin, type AdminSessionPayload } from '@/lib/server/supabase-auth';

export type AdminGuardResult =
  | { ok: true; admin: AdminSessionPayload }
  | { ok: false; response: NextResponse };

export async function requireAdmin(): Promise<AdminGuardResult> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }
  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'SQL database is not configured.' },
        { status: 503 }
      ),
    };
  }
  return { ok: true, admin };
}

export async function parseJsonObject(
  req: NextRequest
): Promise<Record<string, unknown> | null> {
  try {
    const data = await req.json();
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return null;
    }
    return data as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function extractEntityId(req: NextRequest): Promise<string | null> {
  const queryId = req.nextUrl.searchParams.get('id')?.trim();
  if (queryId) return queryId;

  const body = await parseJsonObject(req);
  if (body && typeof body.id === 'string' && body.id.trim().length > 0) {
    return body.id.trim();
  }
  return null;
}

export function generateCmsId(prefix: string): string {
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${random}`;
}

export function revalidatePublicSite(): void {
  revalidatePath('/', 'layout');
}
