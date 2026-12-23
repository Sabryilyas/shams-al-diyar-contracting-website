import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import {
  finalizeChunkedUpload,
  getDbPool,
  isDatabaseConfigured,
  saveAttachment,
  saveUploadChunk,
} from '@/lib/server/db';
import type { AttachmentMeta } from '@/types';
import {
  CV_ACCEPTED_EXTENSIONS,
  CV_ACCEPTED_MIME_TYPES,
  CV_MAX_SIZE_BYTES,
  getFileExtension,
  QUOTATION_ACCEPTED_EXTENSIONS,
  QUOTATION_ACCEPTED_MIME_TYPES,
  QUOTATION_MAX_FILE_SIZE_BYTES,
} from '@/validation/forms';

export const dynamic = 'force-dynamic';

const MAX_SINGLE_UPLOAD_BYTES = 3 * 1024 * 1024; // 3 MB
const MAX_CHUNKS = 20;

function sanitizeFileName(rawName: string): string {
  const base = path.posix.basename(rawName.replace(/\\/g, '/')).trim();
  return base.replace(/[\r\n\0]/g, '').slice(0, 240);
}

function validateFileMetadata(
  fileName: string,
  mimeType: string,
  category?: string
): { ok: true; maxBytes: number } | { ok: false; error: string } {
  if (!fileName) {
    return { ok: false, error: 'File name is required.' };
  }

  const isCv = category === 'cv';
  const acceptedExts = isCv ? CV_ACCEPTED_EXTENSIONS : QUOTATION_ACCEPTED_EXTENSIONS;
  const acceptedMimes = isCv ? CV_ACCEPTED_MIME_TYPES : QUOTATION_ACCEPTED_MIME_TYPES;
  const maxBytes = isCv ? CV_MAX_SIZE_BYTES : QUOTATION_MAX_FILE_SIZE_BYTES;

  const ext = getFileExtension(fileName);
  const normalizedMime = mimeType.trim().toLowerCase();

  const extValid = ext !== '' && (acceptedExts as readonly string[]).includes(ext);
  const mimeValid =
    normalizedMime !== '' && (acceptedMimes as readonly string[]).includes(normalizedMime);

  if (ext !== '') {
    if (!extValid) {
      return {
        ok: false,
        error: `Unsupported file extension "${ext}". Allowed: ${acceptedExts.join(', ')}.`,
      };
    }
  } else if (!mimeValid) {
    return {
      ok: false,
      error: `Unsupported or missing file type (${normalizedMime || 'unknown'}).`,
    };
  }

  return { ok: true, maxBytes };
}

function parseCategory(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed.slice(0, 64) : undefined;
}

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'File storage requires a SQL database (MySQL or PostgreSQL) to be configured.' },
      { status: 503 }
    );
  }

  const contentType = req.headers.get('content-type') || '';

  try {
    // 1. Multipart FormData (single file <= 3MB OR chunked FormData)
    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const category = parseCategory(formData.get('category'));
      const uploadIdRaw = formData.get('uploadId');

      if (typeof uploadIdRaw === 'string' && uploadIdRaw.trim().length > 0) {
        const chunkIndex = Number(formData.get('chunkIndex'));
        const totalChunks = Number(formData.get('totalChunks'));
        const fileName = sanitizeFileName(String(formData.get('fileName') ?? ''));
        const mimeType = String(formData.get('mimeType') ?? 'application/octet-stream').trim();
        const chunkBase64Raw = formData.get('chunkBase64');
        const chunkBlob = formData.get('chunk') ?? formData.get('file');

        let chunkBuffer: Buffer;
        if (typeof chunkBase64Raw === 'string' && chunkBase64Raw.trim().length > 0) {
          chunkBuffer = Buffer.from(chunkBase64Raw.trim(), 'base64');
        } else if (chunkBlob && typeof chunkBlob === 'object' && 'arrayBuffer' in chunkBlob) {
          chunkBuffer = Buffer.from(await (chunkBlob as Blob).arrayBuffer());
        } else {
          return NextResponse.json(
            { error: 'Chunk payload (chunkBase64 or chunk) is required.' },
            { status: 400 }
          );
        }

        return await handleChunkedUpload({
          uploadId: uploadIdRaw.trim(),
          chunkIndex,
          totalChunks,
          fileName,
          mimeType,
          chunkBuffer,
          category,
        });
      }

      const fileEntry = formData.get('file');
      if (!fileEntry || typeof fileEntry !== 'object' || !('arrayBuffer' in fileEntry)) {
        return NextResponse.json(
          { error: 'A multipart "file" field is required.' },
          { status: 400 }
        );
      }

      const fileBlob = fileEntry as File;
      const fileName = sanitizeFileName(fileBlob.name || 'upload');
      const mimeType = (fileBlob.type || 'application/octet-stream').trim();
      const check = validateFileMetadata(fileName, mimeType, category);
      if (!check.ok) {
        return NextResponse.json({ error: check.error }, { status: 400 });
      }

      if (fileBlob.size <= 0) {
        return NextResponse.json({ error: 'Uploaded file is empty.' }, { status: 400 });
      }
      if (fileBlob.size > MAX_SINGLE_UPLOAD_BYTES) {
        return NextResponse.json(
          {
            error:
              'Single multipart upload exceeds 3 MB. Use chunked upload for files up to 10 MB.',
          },
          { status: 413 }
        );
      }
      if (fileBlob.size > check.maxBytes) {
        return NextResponse.json(
          { error: `File exceeds the maximum allowed size (${check.maxBytes} bytes).` },
          { status: 400 }
        );
      }

      const content = Buffer.from(await fileBlob.arrayBuffer());
      const attachment = await saveAttachment({
        fileName,
        mimeType,
        content,
        category,
      });

      return NextResponse.json({ attachment }, { status: 201 });
    }

    // 2. JSON chunked upload
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { error: 'Expected multipart/form-data or JSON chunk payload.' },
        { status: 400 }
      );
    }

    const uploadId = typeof body.uploadId === 'string' ? body.uploadId.trim() : '';
    const chunkIndex = Number(body.chunkIndex);
    const totalChunks = Number(body.totalChunks);
    const fileName = sanitizeFileName(typeof body.fileName === 'string' ? body.fileName : '');
    const mimeType =
      typeof body.mimeType === 'string' && body.mimeType.trim()
        ? body.mimeType.trim()
        : 'application/octet-stream';
    const chunkBase64 = typeof body.chunkBase64 === 'string' ? body.chunkBase64.trim() : '';
    const category = parseCategory(body.category);

    if (!chunkBase64) {
      return NextResponse.json({ error: 'chunkBase64 is required.' }, { status: 400 });
    }

    const chunkBuffer = Buffer.from(chunkBase64, 'base64');
    return await handleChunkedUpload({
      uploadId,
      chunkIndex,
      totalChunks,
      fileName,
      mimeType,
      chunkBuffer,
      category,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'File upload failed.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

async function handleChunkedUpload(params: {
  uploadId: string;
  chunkIndex: number;
  totalChunks: number;
  fileName: string;
  mimeType: string;
  chunkBuffer: Buffer;
  category?: string;
}): Promise<NextResponse> {
  const { uploadId, chunkIndex, totalChunks, fileName, mimeType, chunkBuffer, category } = params;

  if (!/^[a-zA-Z0-9_-]{4,120}$/.test(uploadId)) {
    return NextResponse.json(
      { error: 'Invalid uploadId. Use 4-120 alphanumeric, hyphen, or underscore characters.' },
      { status: 400 }
    );
  }

  if (
    !Number.isInteger(totalChunks) ||
    totalChunks < 1 ||
    totalChunks > MAX_CHUNKS ||
    !Number.isInteger(chunkIndex) ||
    chunkIndex < 0 ||
    chunkIndex >= totalChunks
  ) {
    return NextResponse.json(
      { error: 'Invalid chunkIndex or totalChunks.' },
      { status: 400 }
    );
  }

  const check = validateFileMetadata(fileName, mimeType, category);
  if (!check.ok) {
    return NextResponse.json({ error: check.error }, { status: 400 });
  }

  if (chunkBuffer.length <= 0 || chunkBuffer.length > MAX_SINGLE_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: 'Each chunk must be between 1 byte and 3 MB.' },
      { status: 400 }
    );
  }

  await saveUploadChunk({
    uploadId,
    chunkIndex,
    fileName,
    mimeType,
    totalChunks,
    data: chunkBuffer,
  });

  if (chunkIndex < totalChunks - 1) {
    return NextResponse.json(
      {
        ok: true,
        uploadId,
        chunkIndex,
        totalChunks,
        finalized: false,
      },
      { status: 200 }
    );
  }

  const finalized = await finalizeChunkedUpload(uploadId);
  if (finalized.sizeBytes > check.maxBytes) {
    await getDbPool().query('DELETE FROM attachments WHERE id = $1', [finalized.id]);
    return NextResponse.json(
      {
        error: `Combined file exceeds maximum allowed size (${check.maxBytes} bytes).`,
      },
      { status: 400 }
    );
  }

  const attachment: AttachmentMeta = category
    ? { ...finalized, category }
    : finalized;

  return NextResponse.json({ attachment }, { status: 201 });
}
