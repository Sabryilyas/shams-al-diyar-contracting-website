import { NextResponse } from 'next/server';
import {
  ensureDbSchema,
  getDatabaseDialect,
  getDatabaseDialectLabel,
  getDbPool,
  isDatabaseConfigured,
} from '@/lib/server/db';
import { getPublicSupabaseConfig } from '@/lib/server/supabase-auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const databaseConfigured = isDatabaseConfigured();
  const databaseDialect = getDatabaseDialect();
  const databaseLabel = getDatabaseDialectLabel(databaseDialect);
  const supabaseConfigured = getPublicSupabaseConfig().isConfigured;

  if (!databaseConfigured) {
    return NextResponse.json(
      {
        ok: false,
        databaseConfigured,
        databaseDialect,
        databaseLabel,
        supabaseConfigured,
        error:
          'SQL database is not configured. Set DATABASE_URL (mysql:// or postgresql://) or MYSQL_HOST / MYSQL_DATABASE / MYSQL_USER / MYSQL_PASSWORD.',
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
        databaseDialect,
        databaseLabel,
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
        databaseDialect,
        databaseLabel,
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
