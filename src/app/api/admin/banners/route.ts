import { NextRequest, NextResponse } from 'next/server';
import {
  deleteCmsItem,
  getPublicBootstrapData,
  upsertCmsItem,
} from '@/lib/server/db';
import type { BannerItem } from '@/types';
import {
  extractEntityId,
  generateCmsId,
  parseJsonObject,
  requireAdmin,
  revalidatePublicSite,
} from '@/app/api/admin/_helpers';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const body = await parseJsonObject(req);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  try {
    const id =
      typeof body.id === 'string' && body.id.trim().length > 0
        ? body.id.trim()
        : generateCmsId('bnr');

    const item: BannerItem = {
      ...(body as unknown as Omit<BannerItem, 'id'>),
      id,
    };

    await upsertCmsItem('banners', item.id, null, item, 0);
    revalidatePublicSite();

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create banner.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const body = await parseJsonObject(req);
  if (!body || typeof body.id !== 'string' || body.id.trim().length === 0) {
    return NextResponse.json({ error: 'Banner id is required.' }, { status: 400 });
  }

  try {
    const id = body.id.trim();
    const bootstrap = await getPublicBootstrapData();
    const existing = bootstrap.banners.find((b) => b.id === id);
    if (!existing) {
      return NextResponse.json({ error: 'Banner not found.' }, { status: 404 });
    }

    const updates = body as Partial<BannerItem>;
    const merged: BannerItem = {
      ...existing,
      ...updates,
      id: existing.id,
    };

    await upsertCmsItem('banners', merged.id, null, merged, 0);
    revalidatePublicSite();

    return NextResponse.json({ item: merged }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update banner.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const id = await extractEntityId(req);
  if (!id) {
    return NextResponse.json({ error: 'Banner id is required.' }, { status: 400 });
  }

  try {
    const deleted = await deleteCmsItem('banners', id);
    if (!deleted) {
      return NextResponse.json({ error: 'Banner not found.' }, { status: 404 });
    }
    revalidatePublicSite();
    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to delete banner.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
