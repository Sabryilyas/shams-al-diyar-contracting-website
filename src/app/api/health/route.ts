import { NextResponse } from 'next/server';
import { ensureDbSchema, getDbPool, isDatabaseConfigured } from '@/lib/server/db';
import { getPublicSupabaseConfig } from '@/lib/server/supabase-auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const databaseConfigured = isDatabaseConfigured();
  const supabaseConfigured = getPublicSupabaseConfig().isConfigured;

  if (!databaseConfigured) {
    return NextResponse.json(
      {
        ok: false,
        databaseConfigured,
        supabaseConfigured,
        error: 'PostgreSQL connection string is not configured.',
      },
      {
        status: 503,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  }

  try {
    await ensureDbSchema();
    await getDbPool().query('SELECT 1');

    return NextResponse.json(
      {
        ok: true,
        databaseConfigured,
        supabaseConfigured,
      },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Database health check failed.';
    return NextResponse.json(
      {
        ok: false,
        databaseConfigured,
        supabaseConfigured,
        error: message,
      },
      {
        status: 503,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  }
}
