import { NextResponse } from 'next/server';
import { getPublicSupabaseConfig } from '@/lib/server/supabase-auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const config = getPublicSupabaseConfig();
  return NextResponse.json(config, {
    status: 200,
    headers: { 'Cache-Control': 'no-store' },
  });
}
