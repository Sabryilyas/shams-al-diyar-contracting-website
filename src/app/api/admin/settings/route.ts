import { NextRequest, NextResponse } from 'next/server';
import { getPublicBootstrapData, upsertSingleton } from '@/lib/server/db';
import type { SiteSettings } from '@/types';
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
    const current = bootstrap.siteSettings;
    const updates = body as Partial<SiteSettings> & { contentOverrides?: unknown };

    const nextSocialLinks =
      'socialLinks' in body
        ? ((updates.socialLinks as SiteSettings['socialLinks']) ?? {})
        : current.socialLinks;

    let nextContentOverrides = current.contentOverrides;
    if ('contentOverrides' in body) {
      if (body.contentOverrides === null || body.contentOverrides === undefined) {
        nextContentOverrides = undefined;
      } else if (typeof body.contentOverrides === 'object') {
        nextContentOverrides = {
          ...(current.contentOverrides ?? {}),
          ...(body.contentOverrides as NonNullable<SiteSettings['contentOverrides']>),
        };
      }
    }

    const next: SiteSettings = {
      ...current,
      ...(updates as Partial<SiteSettings>),
      socialLinks: nextSocialLinks,
      contentOverrides: nextContentOverrides,
    };

    await upsertSingleton('site_settings', next);
    revalidatePublicSite();

    return NextResponse.json({ siteSettings: next }, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Failed to update site settings.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
