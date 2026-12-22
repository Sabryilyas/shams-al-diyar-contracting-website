import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { deleteStaff, listStaff, upsertStaff } from '@/lib/server/db';
import { parseJsonObject, requireAdmin } from '@/app/api/admin/_helpers';

export const dynamic = 'force-dynamic';

const STAFF_POST_SCHEMA = z.object({
  email: z.string().trim().email('Valid email address is required.'),
  role: z.enum(['admin', 'editor', 'hr_reviewer', 'disabled']),
  name: z.string().trim().max(120).optional(),
});

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const staff = await listStaff();
    return NextResponse.json(
      { staff },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to list staff.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  if (guard.admin.role !== 'admin') {
    return NextResponse.json(
      { error: 'Only administrators can add or modify staff access.' },
      { status: 403 }
    );
  }

  const body = await parseJsonObject(req);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = STAFF_POST_SCHEMA.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Invalid staff payload.',
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const normalizedEmail = parsed.data.email.toLowerCase();
  if (
    normalizedEmail === guard.admin.email.toLowerCase() &&
    parsed.data.role === 'disabled'
  ) {
    return NextResponse.json(
      { error: 'You cannot disable your own active administrator account.' },
      { status: 400 }
    );
  }

  try {
    const member = await upsertStaff(
      normalizedEmail,
      parsed.data.role,
      parsed.data.name
    );
    const staff = await listStaff();
    return NextResponse.json({ member, staff }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update staff.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  if (guard.admin.role !== 'admin') {
    return NextResponse.json(
      { error: 'Only administrators can remove staff access.' },
      { status: 403 }
    );
  }

  let email = req.nextUrl.searchParams.get('email')?.trim() ?? '';
  if (!email) {
    const body = await parseJsonObject(req);
    if (body && typeof body.email === 'string') {
      email = body.email.trim();
    }
  }

  const normalizedEmail = email.toLowerCase();
  if (!normalizedEmail) {
    return NextResponse.json({ error: 'Staff email is required.' }, { status: 400 });
  }

  if (normalizedEmail === guard.admin.email.toLowerCase()) {
    return NextResponse.json(
      { error: 'You cannot delete your own active administrator account.' },
      { status: 400 }
    );
  }

  try {
    const deleted = await deleteStaff(normalizedEmail);
    if (!deleted) {
      return NextResponse.json({ error: 'Staff member not found.' }, { status: 404 });
    }
    const staff = await listStaff();
    return NextResponse.json(
      { ok: true, email: normalizedEmail, staff },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to delete staff.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
