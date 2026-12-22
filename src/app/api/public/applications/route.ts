import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { insertApplication, isDatabaseConfigured } from '@/lib/server/db';
import { careerApplicationSchema } from '@/validation/forms';

export const dynamic = 'force-dynamic';

const applicationExtraSchema = z.object({
  cvAttachmentId: z.string().trim().optional(),
  cvFileName: z.string().trim().optional(),
  cvFileSizeBytes: z.number().nonnegative().optional(),
  cvMimeType: z.string().trim().optional(),
});

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'Database is not configured to accept applications.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = careerApplicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Invalid career application submission.',
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const extra = applicationExtraSchema.safeParse(body);
  if (!extra.success) {
    return NextResponse.json(
      {
        error: extra.error.issues[0]?.message ?? 'Invalid CV attachment metadata.',
        issues: extra.error.flatten(),
      },
      { status: 400 }
    );
  }

  try {
    const record = await insertApplication({
      vacancyId: parsed.data.vacancyId || undefined,
      vacancyTitle: parsed.data.vacancyTitle,
      applicantName: parsed.data.applicantName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      whatsapp: parsed.data.whatsapp || undefined,
      department: parsed.data.department || undefined,
      qualifications: parsed.data.qualifications || undefined,
      nationality: parsed.data.nationality || undefined,
      yearsExperience: parsed.data.yearsExperience,
      currentLocation: parsed.data.currentLocation,
      coverNote: parsed.data.coverNote || undefined,
      cvAttachmentId: extra.data.cvAttachmentId || undefined,
      cvFileName: extra.data.cvFileName || undefined,
      cvFileSizeBytes: extra.data.cvFileSizeBytes,
      cvMimeType: extra.data.cvMimeType || undefined,
    });

    return NextResponse.json({ record }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save job application.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
