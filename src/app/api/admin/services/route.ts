import { NextRequest, NextResponse } from 'next/server';
import {
  deleteCmsItem,
  getPublicBootstrapData,
  upsertCmsItem,
} from '@/lib/server/db';
import type { ServiceItem } from '@/types';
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
    const now = new Date().toISOString();
    const id =
      typeof body.id === 'string' && body.id.trim().length > 0
        ? body.id.trim()
        : generateCmsId('srv');
    const slug =
      typeof body.slug === 'string' && body.slug.trim().length > 0
        ? body.slug.trim()
        : id.toLowerCase();

    const item: ServiceItem = {
      ...(body as unknown as Omit<ServiceItem, 'id' | 'createdAt' | 'updatedAt'>),
      id,
      slug,
      order: typeof body.order === 'number' ? body.order : 0,
      createdAt:
        typeof body.createdAt === 'string' && body.createdAt ? body.createdAt : now,
      updatedAt: now,
    };

    await upsertCmsItem('services', item.id, item.slug, item, item.order);
    revalidatePublicSite();

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create service.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const body = await parseJsonObject(req);
  if (!body || typeof body.id !== 'string' || body.id.trim().length === 0) {
    return NextResponse.json({ error: 'Service id is required.' }, { status: 400 });
  }

  try {
    const id = body.id.trim();
    const bootstrap = await getPublicBootstrapData();
    const existing = bootstrap.services.find((s) => s.id === id);
    if (!existing) {
      return NextResponse.json({ error: 'Service not found.' }, { status: 404 });
    }

    const now = new Date().toISOString();
    const updates = body as Partial<ServiceItem>;
    const merged: ServiceItem = {
      ...existing,
      ...updates,
      id: existing.id,
      createdAt: existing.createdAt,
      updatedAt: now,
    };

    await upsertCmsItem(
      'services',
      merged.id,
      merged.slug,
      merged,
      merged.order ?? 0
    );
    revalidatePublicSite();

    return NextResponse.json({ item: merged }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update service.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const id = await extractEntityId(req);
  if (!id) {
    return NextResponse.json({ error: 'Service id is required.' }, { status: 400 });
  }

  try {
    const deleted = await deleteCmsItem('services', id);
    if (!deleted) {
      return NextResponse.json({ error: 'Service not found.' }, { status: 404 });
    }
    revalidatePublicSite();
    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to delete service.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
