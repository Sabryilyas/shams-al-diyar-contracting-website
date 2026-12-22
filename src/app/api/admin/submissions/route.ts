import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  deleteSubmission,
  type SubmissionKind,
  updateSubmissionStatus,
} from '@/lib/server/db';
import type {
  ApplicationStatus,
  EnquiryStatus,
  QuotationStatus,
} from '@/types';
import { parseJsonObject, requireAdmin } from '@/app/api/admin/_helpers';

export const dynamic = 'force-dynamic';

const KIND_SCHEMA = z.enum(['quotation', 'application', 'enquiry']);

const STATUS_BY_KIND: Record<SubmissionKind, readonly string[]> = {
  quotation: ['new', 'reviewing', 'quoted', 'closed'],
  application: ['submitted', 'under_review', 'shortlisted', 'archived'],
  enquiry: ['new', 'responded', 'archived'],
};

export async function PATCH(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const body = await parseJsonObject(req);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const kindParsed = KIND_SCHEMA.safeParse(body.kind);
  const id = typeof body.id === 'string' ? body.id.trim() : '';
  const status = typeof body.status === 'string' ? body.status.trim() : '';

  if (!kindParsed.success || !id || !status) {
    return NextResponse.json(
      { error: 'kind, id, and status are required.' },
      { status: 400 }
    );
  }

  const kind = kindParsed.data;
  if (!STATUS_BY_KIND[kind].includes(status)) {
    return NextResponse.json(
      {
        error: `Invalid status "${status}" for ${kind}. Allowed: ${STATUS_BY_KIND[kind].join(', ')}.`,
      },
      { status: 400 }
    );
  }

  try {
    const updated = await updateSubmissionStatus(
      kind,
      id,
      status as QuotationStatus | ApplicationStatus | EnquiryStatus
    );
    if (!updated) {
      return NextResponse.json({ error: 'Submission not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, kind, id, status }, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Failed to update submission status.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  let rawKind: unknown = req.nextUrl.searchParams.get('kind');
  let rawId: unknown = req.nextUrl.searchParams.get('id');

  if (!rawKind || !rawId) {
    const body = await parseJsonObject(req);
    if (body) {
      rawKind = rawKind || body.kind;
      rawId = rawId || body.id;
    }
  }

  const kindParsed = KIND_SCHEMA.safeParse(rawKind);
  const id = typeof rawId === 'string' ? rawId.trim() : '';

  if (!kindParsed.success || !id) {
    return NextResponse.json(
      { error: 'kind and id are required.' },
      { status: 400 }
    );
  }

  try {
    const deleted = await deleteSubmission(kindParsed.data, id);
    if (!deleted) {
      return NextResponse.json({ error: 'Submission not found.' }, { status: 404 });
    }
    return NextResponse.json(
      { ok: true, kind: kindParsed.data, id },
      { status: 200 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Failed to delete submission.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
