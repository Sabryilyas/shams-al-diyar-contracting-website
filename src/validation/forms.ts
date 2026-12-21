import { z } from 'zod';
import { getDictionary } from '@/i18n/use-dictionary';
import type { Locale } from '@/types';

// ============================================================================
// File Validation Constants & Helpers
// ============================================================================

export const CV_MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const CV_ACCEPTED_EXTENSIONS = ['.pdf', '.doc', '.docx'] as const;
export const CV_ACCEPTED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
] as const;

export const QUOTATION_MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const QUOTATION_MAX_FILES = 10;

export type QuotationAttachmentCategory =
  | 'document'
  | 'drawing'
  | 'photograph'
  | 'video';

export const QUOTATION_ACCEPTED_EXTENSIONS = [
  '.pdf',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.dwg',
  '.dxf',
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.mp4',
  '.mov',
  '.webm',
] as const;

export const QUOTATION_ACCEPTED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/acad',
  'application/x-acad',
  'application/dwg',
  'image/vnd.dwg',
  'image/vnd.dxf',
  'application/dxf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'video/mp4',
  'video/quicktime',
  'video/webm',
] as const;

export function getFileExtension(fileName: string): string {
  const dotIndex = fileName.lastIndexOf('.');
  if (dotIndex === -1) return '';
  return fileName.slice(dotIndex).toLowerCase();
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function detectAttachmentCategory(file: File): QuotationAttachmentCategory {
  const ext = getFileExtension(file.name);
  const mime = file.type.toLowerCase();

  if (ext === '.dwg' || ext === '.dxf' || mime.includes('dwg') || mime.includes('dxf')) {
    return 'drawing';
  }
  if (
    mime.startsWith('image/') ||
    ext === '.jpg' ||
    ext === '.jpeg' ||
    ext === '.png' ||
    ext === '.webp'
  ) {
    return 'photograph';
  }
  if (
    mime.startsWith('video/') ||
    ext === '.mp4' ||
    ext === '.mov' ||
    ext === '.webm'
  ) {
    return 'video';
  }
  return 'document';
}

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export function validateCvFile(file: File, locale: Locale = 'en'): FileValidationResult {
  const dict = getDictionary(locale).validation;
  const ext = getFileExtension(file.name);
  const mimeValid =
    file.type !== '' &&
    (CV_ACCEPTED_MIME_TYPES as readonly string[]).includes(file.type.toLowerCase());
  const extValid = (CV_ACCEPTED_EXTENSIONS as readonly string[]).includes(ext);

  if (!extValid && !mimeValid) {
    return { valid: false, error: dict.cvInvalidType };
  }
  if (file.size > CV_MAX_SIZE_BYTES) {
    return { valid: false, error: dict.cvTooLarge };
  }
  return { valid: true };
}

export function validateQuotationFile(
  file: File,
  locale: Locale = 'en'
): FileValidationResult {
  const dict = getDictionary(locale).validation;
  const ext = getFileExtension(file.name);
  const mimeValid =
    file.type !== '' &&
    (QUOTATION_ACCEPTED_MIME_TYPES as readonly string[]).includes(file.type.toLowerCase());
  const extValid = (QUOTATION_ACCEPTED_EXTENSIONS as readonly string[]).includes(ext);

  if (!extValid && !mimeValid) {
    return { valid: false, error: `${file.name}: ${dict.attachmentInvalidType}` };
  }
  if (file.size > QUOTATION_MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: `${file.name}: ${dict.attachmentTooLarge}` };
  }
  return { valid: true };
}

export interface MultiFileValidationResult {
  valid: boolean;
  validFiles: File[];
  errors: string[];
}

export function validateQuotationFiles(
  files: File[],
  existingCount = 0,
  locale: Locale = 'en'
): MultiFileValidationResult {
  const dict = getDictionary(locale).validation;
  const errors: string[] = [];
  const validFiles: File[] = [];

  if (existingCount + files.length > QUOTATION_MAX_FILES) {
    errors.push(dict.attachmentMaxCount);
  }

  const remainingSlots = Math.max(0, QUOTATION_MAX_FILES - existingCount);
  for (const file of files.slice(0, remainingSlots)) {
    const res = validateQuotationFile(file, locale);
    if (res.valid) {
      validFiles.push(file);
    } else if (res.error) {
      errors.push(res.error);
    }
  }

  return {
    valid: errors.length === 0,
    validFiles,
    errors,
  };
}

// ============================================================================
// Phone Regex & Shared Field Validators
// ============================================================================

const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

function optionalPhoneValidator(message: string) {
  return z
    .string()
    .trim()
    .refine((val) => val === '' || PHONE_REGEX.test(val), { message })
    .optional();
}

// ============================================================================
// Quotation Form Schema
// ============================================================================

export function createQuotationFormSchema(locale: Locale = 'en') {
  const v = getDictionary(locale).validation;

  return z.object({
    clientName: z.string().trim().min(2, v.nameMin),
    contactPerson: z.string().trim().min(2, v.contactPersonMin),
    companyName: z.string().trim().optional(),
    phone: z.string().trim().regex(PHONE_REGEX, v.invalidPhone),
    whatsapp: optionalPhoneValidator(v.invalidWhatsapp),
    email: z.string().trim().email(v.invalidEmail),
    projectLocation: z.string().trim().min(2, v.locationRequired),
    industrySector: z.string().trim().optional(),
    serviceIds: z.array(z.string()).min(1, v.serviceRequired),
    estimatedAreaSqm: z.string().trim().optional(),
    expectedStartDate: z.string().trim().optional(),
    budgetRange: z.string().trim().optional(),
    scopeDetails: z.string().trim().min(15, v.scopeMin),
    consent: z.boolean().refine((val) => val === true, { message: v.consentRequired }),
  });
}

export const quotationFormSchema = createQuotationFormSchema('en');
export type QuotationFormValues = z.infer<typeof quotationFormSchema>;

// ============================================================================
// Career Application Form Schema
// ============================================================================

export function createCareerApplicationSchema(locale: Locale = 'en') {
  const v = getDictionary(locale).validation;

  return z.object({
    vacancyId: z.string().trim().optional(),
    vacancyTitle: z.string().trim().min(2, v.vacancyRequired),
    applicantName: z.string().trim().min(2, v.nameMin),
    email: z.string().trim().email(v.invalidEmail),
    phone: z.string().trim().regex(PHONE_REGEX, v.invalidPhone),
    whatsapp: optionalPhoneValidator(v.invalidWhatsapp),
    department: z.string().trim().optional(),
    nationality: z.string().trim().optional(),
    yearsExperience: z
      .number({ message: v.experienceInvalid })
      .min(0, v.experienceInvalid)
      .max(60, v.experienceInvalid),
    currentLocation: z.string().trim().min(2, v.locationRequired),
    qualifications: z.string().trim().optional(),
    coverNote: z.string().trim().optional(),
    consent: z.boolean().refine((val) => val === true, { message: v.consentRequired }),
  });
}

export const careerApplicationSchema = createCareerApplicationSchema('en');
export type CareerApplicationFormValues = z.infer<typeof careerApplicationSchema>;

// ============================================================================
// Contact Form Schema
// ============================================================================

export function createContactFormSchema(locale: Locale = 'en') {
  const v = getDictionary(locale).validation;

  return z.object({
    name: z.string().trim().min(2, v.nameMin),
    email: z.string().trim().email(v.invalidEmail),
    phone: optionalPhoneValidator(v.invalidPhone),
    preferredChannel: z.enum(['phone', 'email', 'whatsapp']).optional(),
    subject: z.string().trim().min(3, v.subjectMin),
    message: z.string().trim().min(10, v.messageMin),
    consent: z.boolean().refine((val) => val === true, { message: v.consentRequired }),
  });
}

export const contactFormSchema = createContactFormSchema('en');
export type ContactFormValues = z.infer<typeof contactFormSchema>;
