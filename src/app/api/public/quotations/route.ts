import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { insertQuotation, isDatabaseConfigured } from '@/lib/server/db';
import { quotationFormSchema } from '@/validation/forms';

export const dynamic = 'force-dynamic';

const attachmentMetaSchema = z.object({
  id: z.string().trim().min(1),
  name: z.string().trim().min(1),
  category: z.string().trim().optional(),
  sizeBytes: z.number().nonnegative(),
  mimeType: z.string().trim().min(1),
});

const attachmentNameSchema = z.object({
  name: z.string().trim().min(1),
  category: z.string().trim().min(1),
  sizeBytes: z.number().nonnegative(),
});

const quotationExtraSchema = z.object({
  targetTimeline: z.string().trim().optional(),
  attachments: z.array(attachmentMetaSchema).max(10).optional(),
  attachmentNames: z.array(attachmentNameSchema).max(10).optional(),
});

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'Database is not configured to accept submissions.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = quotationFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Invalid quotation submission.',
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const extra = quotationExtraSchema.safeParse(body);
  if (!extra.success) {
    return NextResponse.json(
      {
        error: extra.error.issues[0]?.message ?? 'Invalid quotation attachment metadata.',
        issues: extra.error.flatten(),
      },
      { status: 400 }
    );
  }

  try {
    const record = await insertQuotation({
      clientName: parsed.data.clientName,
      contactPerson: parsed.data.contactPerson,
      companyName: parsed.data.companyName || undefined,
      email: parsed.data.email,
      phone: parsed.data.phone,
      whatsapp: parsed.data.whatsapp || undefined,
      serviceIds: parsed.data.serviceIds,
      industrySector: parsed.data.industrySector || undefined,
      projectLocation: parsed.data.projectLocation,
      estimatedAreaSqm: parsed.data.estimatedAreaSqm || undefined,
      targetTimeline: extra.data.targetTimeline || undefined,
      expectedStartDate: parsed.data.expectedStartDate || undefined,
      budgetRange: parsed.data.budgetRange || undefined,
      attachments: extra.data.attachments,
      attachmentNames: extra.data.attachmentNames,
      scopeDetails: parsed.data.scopeDetails,
    });

    return NextResponse.json({ record }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save quotation request.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
