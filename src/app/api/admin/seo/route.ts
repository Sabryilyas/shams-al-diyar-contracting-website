import { NextRequest, NextResponse } from 'next/server';
import { getPublicBootstrapData, upsertSingleton } from '@/lib/server/db';
import type { SeoSettings } from '@/types';
import {
  parseJsonObject,
  requireAdmin,
  revalidatePublicSite,
} from '@/app/api/admin/_helpers';

export const dynamic = 'force-dynamic';

export async function PUT(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const body = await parseJsonObject(req);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  try {
    const bootstrap = await getPublicBootstrapData();
    const updates = body as Partial<SeoSettings>;
    const next: SeoSettings = {
      ...bootstrap.seoSettings,
      ...updates,
    };

    await upsertSingleton('seo_settings', next);
    revalidatePublicSite();

    return NextResponse.json({ seoSettings: next }, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Failed to update SEO settings.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
