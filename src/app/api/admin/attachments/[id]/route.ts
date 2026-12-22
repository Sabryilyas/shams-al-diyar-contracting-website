import { NextRequest, NextResponse } from 'next/server';
import { getAttachmentById } from '@/lib/server/db';
import { requireAdmin } from '@/app/api/admin/_helpers';

export const dynamic = 'force-dynamic';

function sanitizeHeaderFilename(name: string): string {
  return name.replace(/["\\\r\n\0]/g, '_').trim() || 'attachment';
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const trimmedId = id?.trim();
  if (!trimmedId) {
    return NextResponse.json({ error: 'Attachment id is required.' }, { status: 400 });
  }

  try {
    const attachment = await getAttachmentById(trimmedId);
    if (!attachment) {
      return NextResponse.json({ error: 'Attachment not found.' }, { status: 404 });
    }

    const safeFileName = sanitizeHeaderFilename(attachment.fileName);
    const encodedFileName = encodeURIComponent(attachment.fileName);

    return new NextResponse(new Uint8Array(attachment.content), {
      status: 200,
      headers: {
        'Content-Type': attachment.mimeType || 'application/octet-stream',
        'Content-Length': String(attachment.sizeBytes),
        'Content-Disposition': `attachment; filename="${safeFileName}"; filename*=UTF-8''${encodedFileName}`,
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Failed to fetch attachment.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
