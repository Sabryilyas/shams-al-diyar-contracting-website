import type { AttachmentMeta } from '@/types';

const SINGLE_UPLOAD_THRESHOLD_BYTES = 2 * 1024 * 1024; // 2 MB
const CHUNK_SIZE_BYTES = Math.floor(1.5 * 1024 * 1024); // 1.5 MB raw -> ~2 MB base64 JSON

export interface UploadFileOptions {
  category?: string;
  onProgress?: (percent: number) => void;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const blockSize = 0x8000; // 32 KB blocks avoid call-stack overflow
  let binary = '';
  for (let i = 0; i < bytes.length; i += blockSize) {
    const slice = bytes.subarray(i, Math.min(i + blockSize, bytes.length));
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

async function parseUploadResponse(res: Response): Promise<{
  attachment?: AttachmentMeta;
  error?: string;
}> {
  const text = await res.text();
  let data: Record<string, unknown> = {};
  if (text) {
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      if (!res.ok) {
        throw new Error(`Upload failed (${res.status}): ${text.slice(0, 200)}`);
      }
      throw new Error('Server returned an invalid upload response.');
    }
  }

  if (!res.ok) {
    const message =
      typeof data.error === 'string' && data.error.trim().length > 0
        ? data.error
        : `Upload failed with status ${res.status}.`;
    throw new Error(message);
  }

  return {
    attachment: data.attachment as AttachmentMeta | undefined,
    error: typeof data.error === 'string' ? data.error : undefined,
  };
}

function createUploadId(): string {
  const random =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/[^a-zA-Z0-9_-]/g, '')
      : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  return `upl_${random}`.slice(0, 80);
}

/**
 * Uploads a browser File to `POST /api/public/uploads`.
 * - Files <= 2 MB are sent in a single multipart FormData request.
 * - Files > 2 MB (up to 10 MB) are split sequentially into 1.5 MB base64 chunks
 *   to stay safely below Vercel's 4.5 MB serverless body limit.
 */
export async function uploadFileToServer(
  file: File,
  categoryOrOptions?: string | UploadFileOptions
): Promise<AttachmentMeta> {
  const options: UploadFileOptions =
    typeof categoryOrOptions === 'string'
      ? { category: categoryOrOptions }
      : categoryOrOptions ?? {};

  const { category, onProgress } = options;

  if (file.size <= 0) {
    throw new Error(`File "${file.name}" is empty.`);
  }

  if (file.size <= SINGLE_UPLOAD_THRESHOLD_BYTES) {
    const formData = new FormData();
    formData.append('file', file);
    if (category) {
      formData.append('category', category);
    }

    const res = await fetch('/api/public/uploads', {
      method: 'POST',
      body: formData,
    });

    const parsed = await parseUploadResponse(res);
    if (!parsed.attachment) {
      throw new Error(parsed.error || 'Server did not return attachment metadata.');
    }
    onProgress?.(100);
    return parsed.attachment;
  }

  const uploadId = createUploadId();
  const totalChunks = Math.ceil(file.size / CHUNK_SIZE_BYTES);
  const mimeType = file.type || 'application/octet-stream';

  let finalAttachment: AttachmentMeta | undefined;

  for (let chunkIndex = 0; chunkIndex < totalChunks; chunkIndex++) {
    const start = chunkIndex * CHUNK_SIZE_BYTES;
    const end = Math.min(file.size, start + CHUNK_SIZE_BYTES);
    const chunkBuffer = await file.slice(start, end).arrayBuffer();
    const chunkBase64 = arrayBufferToBase64(chunkBuffer);

    const res = await fetch('/api/public/uploads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        uploadId,
        chunkIndex,
        totalChunks,
        fileName: file.name,
        mimeType,
        chunkBase64,
        category,
      }),
    });

    const parsed = await parseUploadResponse(res);
    onProgress?.(Math.round(((chunkIndex + 1) / totalChunks) * 100));

    if (chunkIndex === totalChunks - 1) {
      finalAttachment = parsed.attachment;
    }
  }

  if (!finalAttachment) {
    throw new Error('Chunked upload completed without attachment confirmation.');
  }

  return finalAttachment;
}
