import { NextRequest, NextResponse } from 'next/server';
import { insertContactEnquiry, isDatabaseConfigured } from '@/lib/server/db';
import { contactFormSchema } from '@/validation/forms';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'Database is not configured to accept enquiries.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Invalid contact enquiry submission.',
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  try {
    const record = await insertContactEnquiry({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || undefined,
      subject: parsed.data.subject,
      message: parsed.data.message,
      preferredChannel: parsed.data.preferredChannel,
    });

    return NextResponse.json({ record }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save contact enquiry.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
