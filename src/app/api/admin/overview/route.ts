import { NextResponse } from 'next/server';
import { getAdminOverviewData } from '@/lib/server/db';
import { requireAdmin } from '@/app/api/admin/_helpers';

export const dynamic = 'force-dynamic';

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const overview = await getAdminOverviewData();
    return NextResponse.json(
      {
        ...overview,
        admin: guard.admin,
      },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Failed to load admin overview data.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
