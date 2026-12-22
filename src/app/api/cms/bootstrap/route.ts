import { NextResponse } from 'next/server';
import { getPublicBootstrapDataSafe } from '@/lib/server/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getPublicBootstrapDataSafe();
  return NextResponse.json(data, {
    status: 200,
    headers: { 'Cache-Control': 'no-store' },
  });
}
