import { NextRequest, NextResponse } from 'next/server';
import {
  deleteCmsItem,
  getPublicBootstrapData,
  upsertCmsItem,
} from '@/lib/server/db';
import type { TestimonialItem } from '@/types';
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
        : generateCmsId('tst');

    const item: TestimonialItem = {
      ...(body as unknown as Omit<TestimonialItem, 'id'>),
      id,
    };

    await upsertCmsItem('testimonials', item.id, null, item, 0);
    revalidatePublicSite();

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create testimonial.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const body = await parseJsonObject(req);
  if (!body || typeof body.id !== 'string' || body.id.trim().length === 0) {
    return NextResponse.json({ error: 'Testimonial id is required.' }, { status: 400 });
  }

  try {
    const id = body.id.trim();
    const bootstrap = await getPublicBootstrapData();
    const existing = bootstrap.testimonials.find((t) => t.id === id);
    if (!existing) {
      return NextResponse.json({ error: 'Testimonial not found.' }, { status: 404 });
    }

    const updates = body as Partial<TestimonialItem>;
    const merged: TestimonialItem = {
      ...existing,
      ...updates,
      id: existing.id,
    };

    await upsertCmsItem('testimonials', merged.id, null, merged, 0);
    revalidatePublicSite();

    return NextResponse.json({ item: merged }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update testimonial.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const id = await extractEntityId(req);
  if (!id) {
    return NextResponse.json({ error: 'Testimonial id is required.' }, { status: 400 });
  }

  try {
    const deleted = await deleteCmsItem('testimonials', id);
    if (!deleted) {
      return NextResponse.json({ error: 'Testimonial not found.' }, { status: 404 });
    }
    revalidatePublicSite();
    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to delete testimonial.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
