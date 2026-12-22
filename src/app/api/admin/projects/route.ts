import { NextRequest, NextResponse } from 'next/server';
import {
  deleteCmsItem,
  getPublicBootstrapData,
  upsertCmsItem,
} from '@/lib/server/db';
import type { ProjectItem } from '@/types';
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
        : generateCmsId('prj');
    const slug =
      typeof body.slug === 'string' && body.slug.trim().length > 0
        ? body.slug.trim()
        : id.toLowerCase();

    const item: ProjectItem = {
      ...(body as unknown as Omit<ProjectItem, 'id'>),
      id,
      slug,
    };

    await upsertCmsItem('projects', item.id, item.slug, item, 0);
    revalidatePublicSite();

    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create project.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const body = await parseJsonObject(req);
  if (!body || typeof body.id !== 'string' || body.id.trim().length === 0) {
    return NextResponse.json({ error: 'Project id is required.' }, { status: 400 });
  }

  try {
    const id = body.id.trim();
    const bootstrap = await getPublicBootstrapData();
    const existing = bootstrap.projects.find((p) => p.id === id);
    if (!existing) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }

    const updates = body as Partial<ProjectItem>;
    const merged: ProjectItem = {
      ...existing,
      ...updates,
      id: existing.id,
    };

    await upsertCmsItem('projects', merged.id, merged.slug, merged, 0);
    revalidatePublicSite();

    return NextResponse.json({ item: merged }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update project.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const id = await extractEntityId(req);
  if (!id) {
    return NextResponse.json({ error: 'Project id is required.' }, { status: 400 });
  }

  try {
    const deleted = await deleteCmsItem('projects', id);
    if (!deleted) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }
    revalidatePublicSite();
    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to delete project.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
