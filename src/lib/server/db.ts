import crypto from 'node:crypto';
import { Pool } from 'pg';
import {
  DEFAULT_SEO_SETTINGS,
  DEFAULT_SITE_SETTINGS,
  SEED_BANNERS,
  SEED_INDUSTRIES,
  SEED_PROJECTS,
  SEED_SERVICES,
  SEED_TESTIMONIALS,
  SEED_VACANCIES,
} from '@/lib/constants';
import type {
  AdminOverviewData,
  AdminRole,
  AdminStaffMember,
  ApplicationStatus,
  AttachmentMeta,
  BannerItem,
  ContactEnquiryRecord,
  EnquiryStatus,
  IndustryItem,
  JobApplicationRecord,
  ProjectItem,
  PublicBootstrapData,
  QuotationRequestRecord,
  QuotationStatus,
  SeoSettings,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
  VacancyItem,
} from '@/types';

export type CmsItemKind =
  | 'services'
  | 'projects'
  | 'industries'
  | 'vacancies'
  | 'testimonials'
  | 'banners';

export type CmsSingletonKey = 'site_settings' | 'seo_settings';

export type SubmissionKind = 'quotation' | 'application' | 'enquiry';

export interface StoredAttachmentRecord {
  id: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  content: Buffer;
  createdAt: string;
}

const globalForPg = globalThis as unknown as {
  __sadPgPool?: Pool;
  __sadPgPoolUrl?: string;
  __sadEnsureSchemaPromise?: Promise<void>;
};

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS cms_singletons (
    key TEXT PRIMARY KEY,
    data JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS cms_items (
    id TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    slug TEXT,
    data JSONB NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS cms_items_kind_slug_uidx
    ON cms_items (kind, slug)
    WHERE slug IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS cms_items_kind_sort_idx
    ON cms_items (kind, sort_order, updated_at DESC)`,
  `CREATE TABLE IF NOT EXISTS admin_staff (
    email TEXT PRIMARY KEY,
    name TEXT,
    role TEXT NOT NULL DEFAULT 'admin',
    avatar_url TEXT,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS attachments (
    id TEXT PRIMARY KEY,
    file_name TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    size_bytes INT NOT NULL,
    content BYTEA NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS upload_chunks (
    upload_id TEXT NOT NULL,
    chunk_index INT NOT NULL,
    file_name TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    total_chunks INT NOT NULL,
    data BYTEA NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (upload_id, chunk_index)
  )`,
  `CREATE TABLE IF NOT EXISTS job_applications (
    id TEXT PRIMARY KEY,
    vacancy_id TEXT,
    vacancy_title TEXT NOT NULL,
    applicant_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    whatsapp TEXT,
    department TEXT,
    qualifications TEXT,
    nationality TEXT,
    years_experience INT NOT NULL DEFAULT 0,
    current_location TEXT NOT NULL,
    cover_note TEXT,
    cv_attachment_id TEXT REFERENCES attachments(id) ON DELETE SET NULL,
    cv_file_name TEXT,
    cv_file_size_bytes INT,
    cv_mime_type TEXT,
    status TEXT NOT NULL DEFAULT 'submitted',
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE INDEX IF NOT EXISTS job_applications_submitted_at_idx
    ON job_applications (submitted_at DESC)`,
  `CREATE TABLE IF NOT EXISTS quotation_requests (
    id TEXT PRIMARY KEY,
    reference_code TEXT NOT NULL UNIQUE,
    client_name TEXT NOT NULL,
    contact_person TEXT,
    company_name TEXT,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    whatsapp TEXT,
    service_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
    industry_sector TEXT,
    project_location TEXT NOT NULL,
    estimated_area_sqm TEXT,
    target_timeline TEXT,
    expected_start_date TEXT,
    budget_range TEXT,
    attachments JSONB NOT NULL DEFAULT '[]'::jsonb,
    attachment_names JSONB NOT NULL DEFAULT '[]'::jsonb,
    scope_details TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE INDEX IF NOT EXISTS quotation_requests_submitted_at_idx
    ON quotation_requests (submitted_at DESC)`,
  `CREATE TABLE IF NOT EXISTS contact_enquiries (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    preferred_channel TEXT,
    status TEXT NOT NULL DEFAULT 'new',
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE INDEX IF NOT EXISTS contact_enquiries_submitted_at_idx
    ON contact_enquiries (submitted_at DESC)`,
];

export function getDatabaseUrl(): string | null {
  const url =
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.DB_URL?.trim() ||
    '';
  return url.length > 0 ? url : null;
}

export function isDatabaseConfigured(): boolean {
  return getDatabaseUrl() !== null;
}

export function getDbPool(): Pool {
  const connectionString = getDatabaseUrl();
  if (!connectionString) {
    throw new Error(
      'PostgreSQL connection string is not configured. Set DATABASE_URL, POSTGRES_URL, or DB_URL.'
    );
  }

  if (globalForPg.__sadPgPool && globalForPg.__sadPgPoolUrl === connectionString) {
    return globalForPg.__sadPgPool;
  }

  const lower = connectionString.toLowerCase();
  const useSsl =
    lower.includes('supabase') ||
    lower.includes('sslmode=require') ||
    process.env.NODE_ENV === 'production';

  const pool = new Pool({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    max: 5,
    connectionTimeoutMillis: 8000,
    idleTimeoutMillis: 30000,
  });

  globalForPg.__sadPgPool = pool;
  globalForPg.__sadPgPoolUrl = connectionString;
  return pool;
}

function getDefaultPublicBootstrapData(): PublicBootstrapData {
  return {
    services: SEED_SERVICES,
    projects: SEED_PROJECTS,
    industries: SEED_INDUSTRIES,
    vacancies: SEED_VACANCIES,
    testimonials: SEED_TESTIMONIALS,
    banners: SEED_BANNERS,
    siteSettings: DEFAULT_SITE_SETTINGS,
    seoSettings: DEFAULT_SEO_SETTINGS,
  };
}

function generateEntityId(prefix: string): string {
  const random = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${random}`;
}

function generateReferenceCode(): string {
  const num = crypto.randomInt(100000, 1000000);
  return `SAD-QT-${num}`;
}

function toIsoString(val: unknown): string {
  if (val instanceof Date) {
    return val.toISOString();
  }
  if (typeof val === 'string' && val.length > 0) {
    return val;
  }
  return new Date().toISOString();
}

function normalizeAdminRole(role: unknown): AdminRole {
  if (role === 'admin' || role === 'editor' || role === 'hr_reviewer' || role === 'disabled') {
    return role;
  }
  return 'admin';
}

/**
 * Ensures PostgreSQL schema exists and seeds baseline CMS records ONLY when
 * `cms_singletons` is completely empty. Cached per cold start.
 */
export async function ensureDbSchema(): Promise<void> {
  if (globalForPg.__sadEnsureSchemaPromise) {
    return globalForPg.__sadEnsureSchemaPromise;
  }

  const run = (async () => {
    const pool = getDbPool();
    const client = await pool.connect();

    try {
      for (const stmt of SCHEMA_STATEMENTS) {
        await client.query(stmt);
      }

      const countRes = await client.query<{ cnt: number }>(
        'SELECT COUNT(*)::int AS cnt FROM cms_singletons'
      );
      const singletonCount = countRes.rows[0]?.cnt ?? 0;

      if (singletonCount === 0) {
        await client.query('BEGIN');
        try {
          await client.query(
            `INSERT INTO cms_singletons (key, data, updated_at)
             VALUES ($1, $2::jsonb, NOW())
             ON CONFLICT (key) DO NOTHING`,
            ['site_settings', JSON.stringify(DEFAULT_SITE_SETTINGS)]
          );

          await client.query(
            `INSERT INTO cms_singletons (key, data, updated_at)
             VALUES ($1, $2::jsonb, NOW())
             ON CONFLICT (key) DO NOTHING`,
            ['seo_settings', JSON.stringify(DEFAULT_SEO_SETTINGS)]
          );

          for (const service of SEED_SERVICES) {
            await client.query(
              `INSERT INTO cms_items (id, kind, slug, data, sort_order, updated_at)
               VALUES ($1, 'services', $2, $3::jsonb, $4, NOW())
               ON CONFLICT (id) DO NOTHING`,
              [service.id, service.slug, JSON.stringify(service), service.order]
            );
          }

          for (let i = 0; i < SEED_INDUSTRIES.length; i++) {
            const industry = SEED_INDUSTRIES[i];
            await client.query(
              `INSERT INTO cms_items (id, kind, slug, data, sort_order, updated_at)
               VALUES ($1, 'industries', $2, $3::jsonb, $4, NOW())
               ON CONFLICT (id) DO NOTHING`,
              [industry.id, industry.slug, JSON.stringify(industry), i + 1]
            );
          }

          for (let i = 0; i < SEED_BANNERS.length; i++) {
            const banner = SEED_BANNERS[i];
            await client.query(
              `INSERT INTO cms_items (id, kind, slug, data, sort_order, updated_at)
               VALUES ($1, 'banners', NULL, $2::jsonb, $3, NOW())
               ON CONFLICT (id) DO NOTHING`,
              [banner.id, JSON.stringify(banner), i + 1]
            );
          }

          await client.query('COMMIT');
        } catch (seedErr) {
          await client.query('ROLLBACK');
          throw seedErr;
        }
      }
    } finally {
      client.release();
    }
  })().catch((err) => {
    // Allow subsequent requests to retry schema setup if a transient DB error occurred
    globalForPg.__sadEnsureSchemaPromise = undefined;
    throw err;
  });

  globalForPg.__sadEnsureSchemaPromise = run;
  return run;
}

export async function getPublicBootstrapData(): Promise<PublicBootstrapData> {
  await ensureDbSchema();
  const pool = getDbPool();

  const [singletonsRes, itemsRes] = await Promise.all([
    pool.query<{ key: string; data: unknown }>('SELECT key, data FROM cms_singletons'),
    pool.query<{ id: string; kind: string; data: unknown; sort_order: number }>(
      'SELECT id, kind, data, sort_order FROM cms_items ORDER BY sort_order ASC, updated_at DESC'
    ),
  ]);

  let siteSettings: SiteSettings = DEFAULT_SITE_SETTINGS;
  let seoSettings: SeoSettings = DEFAULT_SEO_SETTINGS;

  for (const row of singletonsRes.rows) {
    if (row.key === 'site_settings' && row.data && typeof row.data === 'object') {
      const persisted = row.data as Partial<SiteSettings>;
      siteSettings = {
        ...DEFAULT_SITE_SETTINGS,
        ...persisted,
        socialLinks: {
          ...(DEFAULT_SITE_SETTINGS.socialLinks ?? {}),
          ...(persisted.socialLinks ?? {}),
        },
        contentOverrides: persisted.contentOverrides
          ? {
              ...(DEFAULT_SITE_SETTINGS.contentOverrides ?? {}),
              ...persisted.contentOverrides,
            }
          : DEFAULT_SITE_SETTINGS.contentOverrides,
      };
    } else if (row.key === 'seo_settings' && row.data && typeof row.data === 'object') {
      const persisted = row.data as Partial<SeoSettings>;
      seoSettings = {
        ...DEFAULT_SEO_SETTINGS,
        ...persisted,
      };
    }
  }

  const services: ServiceItem[] = [];
  const projects: ProjectItem[] = [];
  const industries: IndustryItem[] = [];
  const vacancies: VacancyItem[] = [];
  const testimonials: TestimonialItem[] = [];
  const banners: BannerItem[] = [];

  for (const row of itemsRes.rows) {
    if (!row.data || typeof row.data !== 'object') continue;
    switch (row.kind) {
      case 'services':
        services.push(row.data as ServiceItem);
        break;
      case 'projects':
        projects.push(row.data as ProjectItem);
        break;
      case 'industries':
        industries.push(row.data as IndustryItem);
        break;
      case 'vacancies':
        vacancies.push(row.data as VacancyItem);
        break;
      case 'testimonials':
        testimonials.push(row.data as TestimonialItem);
        break;
      case 'banners':
        banners.push(row.data as BannerItem);
        break;
      default:
        break;
    }
  }

  services.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return {
    services,
    projects,
    industries,
    vacancies,
    testimonials,
    banners,
    siteSettings,
    seoSettings,
  };
}

/**
 * Build-safe and fallback-safe variant of `getPublicBootstrapData()`.
 * If PostgreSQL is unconfigured or unreachable during `next build`, safely
 * returns baseline defaults from `constants.ts` so static/prerendered builds never crash.
 */
export async function getPublicBootstrapDataSafe(): Promise<PublicBootstrapData> {
  if (!isDatabaseConfigured()) {
    return getDefaultPublicBootstrapData();
  }

  try {
    return await getPublicBootstrapData();
  } catch (err) {
    console.warn(
      '[db] Falling back to baseline seed data because PostgreSQL is unreachable:',
      err instanceof Error ? err.message : String(err)
    );
    return getDefaultPublicBootstrapData();
  }
}

export async function getAdminOverviewData(): Promise<AdminOverviewData> {
  await ensureDbSchema();
  const pool = getDbPool();

  const [bootstrap, appsRes, quotesRes, enquiriesRes, staff] = await Promise.all([
    getPublicBootstrapData(),
    pool.query<{
      id: string;
      vacancy_id: string | null;
      vacancy_title: string;
      applicant_name: string;
      email: string;
      phone: string;
      whatsapp: string | null;
      department: string | null;
      qualifications: string | null;
      nationality: string | null;
      years_experience: number;
      current_location: string;
      cover_note: string | null;
      cv_attachment_id: string | null;
      cv_file_name: string | null;
      cv_file_size_bytes: number | null;
      cv_mime_type: string | null;
      status: ApplicationStatus;
      submitted_at: Date | string;
    }>('SELECT * FROM job_applications ORDER BY submitted_at DESC'),
    pool.query<{
      id: string;
      reference_code: string;
      client_name: string;
      contact_person: string | null;
      company_name: string | null;
      email: string;
      phone: string;
      whatsapp: string | null;
      service_ids: string[] | null;
      industry_sector: string | null;
      project_location: string;
      estimated_area_sqm: string | null;
      target_timeline: string | null;
      expected_start_date: string | null;
      budget_range: string | null;
      attachments: AttachmentMeta[] | null;
      attachment_names: { name: string; category: string; sizeBytes: number }[] | null;
      scope_details: string;
      status: QuotationStatus;
      submitted_at: Date | string;
    }>('SELECT * FROM quotation_requests ORDER BY submitted_at DESC'),
    pool.query<{
      id: string;
      name: string;
      email: string;
      phone: string | null;
      subject: string;
      message: string;
      preferred_channel: 'phone' | 'email' | 'whatsapp' | null;
      status: EnquiryStatus;
      submitted_at: Date | string;
    }>('SELECT * FROM contact_enquiries ORDER BY submitted_at DESC'),
    listStaff(),
  ]);

  const jobApplications: JobApplicationRecord[] = appsRes.rows.map((row) => ({
    id: row.id,
    vacancyId: row.vacancy_id ?? undefined,
    vacancyTitle: row.vacancy_title,
    applicantName: row.applicant_name,
    email: row.email,
    phone: row.phone,
    whatsapp: row.whatsapp ?? undefined,
    department: row.department ?? undefined,
    qualifications: row.qualifications ?? undefined,
    nationality: row.nationality ?? undefined,
    yearsExperience: Number(row.years_experience ?? 0),
    currentLocation: row.current_location,
    coverNote: row.cover_note ?? undefined,
    cvAttachmentId: row.cv_attachment_id ?? undefined,
    cvFileName: row.cv_file_name ?? undefined,
    cvFileSizeBytes: row.cv_file_size_bytes ?? undefined,
    cvMimeType: row.cv_mime_type ?? undefined,
    status: row.status,
    submittedAt: toIsoString(row.submitted_at),
    isDemoRedacted: false,
  }));

  const quotationRequests: QuotationRequestRecord[] = quotesRes.rows.map((row) => ({
    id: row.id,
    referenceCode: row.reference_code,
    clientName: row.client_name,
    contactPerson: row.contact_person ?? undefined,
    companyName: row.company_name ?? undefined,
    email: row.email,
    phone: row.phone,
    whatsapp: row.whatsapp ?? undefined,
    serviceIds: Array.isArray(row.service_ids) ? row.service_ids : [],
    industrySector: row.industry_sector ?? undefined,
    projectLocation: row.project_location,
    estimatedAreaSqm: row.estimated_area_sqm ?? undefined,
    targetTimeline: row.target_timeline ?? undefined,
    expectedStartDate: row.expected_start_date ?? undefined,
    budgetRange: row.budget_range ?? undefined,
    attachments: Array.isArray(row.attachments) ? row.attachments : undefined,
    attachmentNames: Array.isArray(row.attachment_names) ? row.attachment_names : undefined,
    scopeDetails: row.scope_details,
    status: row.status,
    submittedAt: toIsoString(row.submitted_at),
  }));

  const contactEnquiries: ContactEnquiryRecord[] = enquiriesRes.rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone ?? undefined,
    subject: row.subject,
    message: row.message,
    preferredChannel: row.preferred_channel ?? undefined,
    status: row.status,
    submittedAt: toIsoString(row.submitted_at),
  }));

  return {
    ...bootstrap,
    jobApplications,
    quotationRequests,
    contactEnquiries,
    staff,
  };
}

export async function upsertSingleton<T>(key: CmsSingletonKey | string, data: T): Promise<T> {
  await ensureDbSchema();
  const pool = getDbPool();
  await pool.query(
    `INSERT INTO cms_singletons (key, data, updated_at)
     VALUES ($1, $2::jsonb, NOW())
     ON CONFLICT (key) DO UPDATE
       SET data = EXCLUDED.data,
           updated_at = NOW()`,
    [key, JSON.stringify(data)]
  );
  return data;
}

export async function upsertCmsItem<T>(
  kind: CmsItemKind | string,
  id: string,
  slug: string | null,
  data: T,
  sortOrder = 0
): Promise<T> {
  await ensureDbSchema();
  const pool = getDbPool();
  const cleanSlug = slug && slug.trim().length > 0 ? slug.trim() : null;
  await pool.query(
    `INSERT INTO cms_items (id, kind, slug, data, sort_order, updated_at)
     VALUES ($1, $2, $3, $4::jsonb, $5, NOW())
     ON CONFLICT (id) DO UPDATE
       SET kind = EXCLUDED.kind,
           slug = EXCLUDED.slug,
           data = EXCLUDED.data,
           sort_order = EXCLUDED.sort_order,
           updated_at = NOW()`,
    [id, kind, cleanSlug, JSON.stringify(data), sortOrder]
  );
  return data;
}

export async function deleteCmsItem(kind: CmsItemKind | string, id: string): Promise<boolean> {
  await ensureDbSchema();
  const pool = getDbPool();
  const res = await pool.query('DELETE FROM cms_items WHERE id = $1 AND kind = $2', [id, kind]);
  return (res.rowCount ?? 0) > 0;
}

export interface InsertQuotationInput {
  id?: string;
  referenceCode?: string;
  clientName: string;
  contactPerson?: string;
  companyName?: string;
  email: string;
  phone: string;
  whatsapp?: string;
  serviceIds: string[];
  industrySector?: string;
  projectLocation: string;
  estimatedAreaSqm?: string;
  targetTimeline?: string;
  expectedStartDate?: string;
  budgetRange?: string;
  attachments?: AttachmentMeta[];
  attachmentNames?: { name: string; category: string; sizeBytes: number }[];
  scopeDetails: string;
  status?: QuotationStatus;
  submittedAt?: string;
  metadata?: Record<string, unknown>;
}

export async function insertQuotation(input: InsertQuotationInput): Promise<QuotationRequestRecord> {
  await ensureDbSchema();
  const pool = getDbPool();
  const id = input.id?.trim() || generateEntityId('qt');
  const referenceCode = input.referenceCode?.trim() || generateReferenceCode();
  const status: QuotationStatus = input.status ?? 'new';
  const submittedAt = input.submittedAt ?? new Date().toISOString();
  const attachments = input.attachments ?? [];
  const attachmentNames =
    input.attachmentNames ??
    attachments.map((att) => ({
      name: att.name,
      category: att.category ?? 'document',
      sizeBytes: att.sizeBytes,
    }));

  const res = await pool.query<{ submitted_at: Date | string }>(
    `INSERT INTO quotation_requests (
       id, reference_code, client_name, contact_person, company_name,
       email, phone, whatsapp, service_ids, industry_sector, project_location,
       estimated_area_sqm, target_timeline, expected_start_date, budget_range,
       attachments, attachment_names, scope_details, status, metadata, submitted_at
     ) VALUES (
       $1, $2, $3, $4, $5,
       $6, $7, $8, $9::jsonb, $10, $11,
       $12, $13, $14, $15,
       $16::jsonb, $17::jsonb, $18, $19, $20::jsonb, $21::timestamptz
     )
     RETURNING submitted_at`,
    [
      id,
      referenceCode,
      input.clientName,
      input.contactPerson ?? null,
      input.companyName ?? null,
      input.email,
      input.phone,
      input.whatsapp ?? null,
      JSON.stringify(input.serviceIds ?? []),
      input.industrySector ?? null,
      input.projectLocation,
      input.estimatedAreaSqm ?? null,
      input.targetTimeline ?? null,
      input.expectedStartDate ?? null,
      input.budgetRange ?? null,
      JSON.stringify(attachments),
      JSON.stringify(attachmentNames),
      input.scopeDetails,
      status,
      JSON.stringify(input.metadata ?? {}),
      submittedAt,
    ]
  );

  return {
    id,
    referenceCode,
    clientName: input.clientName,
    contactPerson: input.contactPerson,
    companyName: input.companyName,
    email: input.email,
    phone: input.phone,
    whatsapp: input.whatsapp,
    serviceIds: input.serviceIds ?? [],
    industrySector: input.industrySector,
    projectLocation: input.projectLocation,
    estimatedAreaSqm: input.estimatedAreaSqm,
    targetTimeline: input.targetTimeline,
    expectedStartDate: input.expectedStartDate,
    budgetRange: input.budgetRange,
    attachments: attachments.length > 0 ? attachments : undefined,
    attachmentNames: attachmentNames.length > 0 ? attachmentNames : undefined,
    scopeDetails: input.scopeDetails,
    status,
    submittedAt: toIsoString(res.rows[0]?.submitted_at ?? submittedAt),
  };
}

export interface InsertApplicationInput {
  id?: string;
  vacancyId?: string;
  vacancyTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  whatsapp?: string;
  department?: string;
  qualifications?: string;
  nationality?: string;
  yearsExperience: number;
  currentLocation: string;
  coverNote?: string;
  cvAttachmentId?: string;
  cvFileName?: string;
  cvFileSizeBytes?: number;
  cvMimeType?: string;
  status?: ApplicationStatus;
  submittedAt?: string;
  metadata?: Record<string, unknown>;
}

export async function insertApplication(
  input: InsertApplicationInput
): Promise<JobApplicationRecord> {
  await ensureDbSchema();
  const pool = getDbPool();
  const id = input.id?.trim() || generateEntityId('app');
  const status: ApplicationStatus = input.status ?? 'submitted';
  const submittedAt = input.submittedAt ?? new Date().toISOString();

  const res = await pool.query<{ submitted_at: Date | string }>(
    `INSERT INTO job_applications (
       id, vacancy_id, vacancy_title, applicant_name, email, phone, whatsapp,
       department, qualifications, nationality, years_experience, current_location,
       cover_note, cv_attachment_id, cv_file_name, cv_file_size_bytes, cv_mime_type,
       status, metadata, submitted_at
     ) VALUES (
       $1, $2, $3, $4, $5, $6, $7,
       $8, $9, $10, $11, $12,
       $13, $14, $15, $16, $17,
       $18, $19::jsonb, $20::timestamptz
     )
     RETURNING submitted_at`,
    [
      id,
      input.vacancyId ?? null,
      input.vacancyTitle,
      input.applicantName,
      input.email,
      input.phone,
      input.whatsapp ?? null,
      input.department ?? null,
      input.qualifications ?? null,
      input.nationality ?? null,
      Math.max(0, Math.round(Number(input.yearsExperience ?? 0))),
      input.currentLocation,
      input.coverNote ?? null,
      input.cvAttachmentId ?? null,
      input.cvFileName ?? null,
      input.cvFileSizeBytes ?? null,
      input.cvMimeType ?? null,
      status,
      JSON.stringify(input.metadata ?? {}),
      submittedAt,
    ]
  );

  return {
    id,
    vacancyId: input.vacancyId,
    vacancyTitle: input.vacancyTitle,
    applicantName: input.applicantName,
    email: input.email,
    phone: input.phone,
    whatsapp: input.whatsapp,
    department: input.department,
    qualifications: input.qualifications,
    nationality: input.nationality,
    yearsExperience: Math.max(0, Math.round(Number(input.yearsExperience ?? 0))),
    currentLocation: input.currentLocation,
    coverNote: input.coverNote,
    cvAttachmentId: input.cvAttachmentId,
    cvFileName: input.cvFileName,
    cvFileSizeBytes: input.cvFileSizeBytes,
    cvMimeType: input.cvMimeType,
    status,
    submittedAt: toIsoString(res.rows[0]?.submitted_at ?? submittedAt),
    isDemoRedacted: false,
  };
}

export interface InsertContactEnquiryInput {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  preferredChannel?: 'phone' | 'email' | 'whatsapp';
  status?: EnquiryStatus;
  submittedAt?: string;
  metadata?: Record<string, unknown>;
}

export async function insertContactEnquiry(
  input: InsertContactEnquiryInput
): Promise<ContactEnquiryRecord> {
  await ensureDbSchema();
  const pool = getDbPool();
  const id = input.id?.trim() || generateEntityId('enq');
  const status: EnquiryStatus = input.status ?? 'new';
  const submittedAt = input.submittedAt ?? new Date().toISOString();

  const res = await pool.query<{ submitted_at: Date | string }>(
    `INSERT INTO contact_enquiries (
       id, name, email, phone, subject, message, preferred_channel,
       status, metadata, submitted_at
     ) VALUES (
       $1, $2, $3, $4, $5, $6, $7,
       $8, $9::jsonb, $10::timestamptz
     )
     RETURNING submitted_at`,
    [
      id,
      input.name,
      input.email,
      input.phone ?? null,
      input.subject,
      input.message,
      input.preferredChannel ?? null,
      status,
      JSON.stringify(input.metadata ?? {}),
      submittedAt,
    ]
  );

  return {
    id,
    name: input.name,
    email: input.email,
    phone: input.phone,
    subject: input.subject,
    message: input.message,
    preferredChannel: input.preferredChannel,
    status,
    submittedAt: toIsoString(res.rows[0]?.submitted_at ?? submittedAt),
  };
}

const SUBMISSION_TABLES: Record<SubmissionKind, string> = {
  quotation: 'quotation_requests',
  application: 'job_applications',
  enquiry: 'contact_enquiries',
};

export async function updateSubmissionStatus(
  kind: SubmissionKind,
  id: string,
  status: QuotationStatus | ApplicationStatus | EnquiryStatus
): Promise<boolean> {
  await ensureDbSchema();
  const pool = getDbPool();
  const table = SUBMISSION_TABLES[kind];
  const res = await pool.query(`UPDATE ${table} SET status = $1 WHERE id = $2`, [status, id]);
  return (res.rowCount ?? 0) > 0;
}

export async function deleteSubmission(kind: SubmissionKind, id: string): Promise<boolean> {
  await ensureDbSchema();
  const pool = getDbPool();
  const table = SUBMISSION_TABLES[kind];
  const res = await pool.query(`DELETE FROM ${table} WHERE id = $1`, [id]);
  return (res.rowCount ?? 0) > 0;
}

export interface SaveUploadChunkInput {
  uploadId: string;
  chunkIndex: number;
  fileName: string;
  mimeType: string;
  totalChunks: number;
  data: Buffer;
}

export async function saveUploadChunk(input: SaveUploadChunkInput): Promise<void> {
  await ensureDbSchema();
  const pool = getDbPool();
  await pool.query(
    `INSERT INTO upload_chunks (
       upload_id, chunk_index, file_name, mime_type, total_chunks, data, created_at
     ) VALUES ($1, $2, $3, $4, $5, $6, NOW())
     ON CONFLICT (upload_id, chunk_index) DO UPDATE
       SET file_name = EXCLUDED.file_name,
           mime_type = EXCLUDED.mime_type,
           total_chunks = EXCLUDED.total_chunks,
           data = EXCLUDED.data,
           created_at = NOW()`,
    [
      input.uploadId,
      input.chunkIndex,
      input.fileName,
      input.mimeType,
      input.totalChunks,
      input.data,
    ]
  );
}

export async function finalizeChunkedUpload(
  uploadId: string,
  attachmentId?: string
): Promise<AttachmentMeta> {
  await ensureDbSchema();
  const pool = getDbPool();
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    const chunksRes = await client.query<{
      chunk_index: number;
      file_name: string;
      mime_type: string;
      total_chunks: number;
      data: Buffer;
    }>(
      `SELECT chunk_index, file_name, mime_type, total_chunks, data
       FROM upload_chunks
       WHERE upload_id = $1
       ORDER BY chunk_index ASC`,
      [uploadId]
    );

    if (chunksRes.rows.length === 0) {
      throw new Error(`No upload chunks found for upload_id "${uploadId}".`);
    }

    const expectedTotal = chunksRes.rows[0].total_chunks;
    if (chunksRes.rows.length !== expectedTotal) {
      throw new Error(
        `Incomplete upload "${uploadId}": received ${chunksRes.rows.length} of ${expectedTotal} chunks.`
      );
    }

    for (let i = 0; i < chunksRes.rows.length; i++) {
      if (chunksRes.rows[i].chunk_index !== i) {
        throw new Error(`Missing chunk index ${i} for upload "${uploadId}".`);
      }
    }

    const fileName = chunksRes.rows[0].file_name;
    const mimeType = chunksRes.rows[0].mime_type || 'application/octet-stream';
    const combined = Buffer.concat(chunksRes.rows.map((row) => row.data));
    const id = attachmentId?.trim() || generateEntityId('att');

    await client.query(
      `INSERT INTO attachments (id, file_name, mime_type, size_bytes, content, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW())`,
      [id, fileName, mimeType, combined.length, combined]
    );

    await client.query('DELETE FROM upload_chunks WHERE upload_id = $1', [uploadId]);
    await client.query('COMMIT');

    return {
      id,
      name: fileName,
      sizeBytes: combined.length,
      mimeType,
    };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

export interface SaveAttachmentInput {
  id?: string;
  fileName: string;
  mimeType: string;
  content: Buffer;
  category?: string;
}

export async function saveAttachment(input: SaveAttachmentInput): Promise<AttachmentMeta> {
  await ensureDbSchema();
  const pool = getDbPool();
  const id = input.id?.trim() || generateEntityId('att');
  const mimeType = input.mimeType || 'application/octet-stream';

  await pool.query(
    `INSERT INTO attachments (id, file_name, mime_type, size_bytes, content, created_at)
     VALUES ($1, $2, $3, $4, $5, NOW())`,
    [id, input.fileName, mimeType, input.content.length, input.content]
  );

  return {
    id,
    name: input.fileName,
    category: input.category,
    sizeBytes: input.content.length,
    mimeType,
  };
}

export async function getAttachmentById(id: string): Promise<StoredAttachmentRecord | null> {
  await ensureDbSchema();
  const pool = getDbPool();
  const res = await pool.query<{
    id: string;
    file_name: string;
    mime_type: string;
    size_bytes: number;
    content: Buffer;
    created_at: Date | string;
  }>(
    'SELECT id, file_name, mime_type, size_bytes, content, created_at FROM attachments WHERE id = $1',
    [id]
  );

  const row = res.rows[0];
  if (!row) return null;

  return {
    id: row.id,
    fileName: row.file_name,
    mimeType: row.mime_type,
    sizeBytes: Number(row.size_bytes),
    content: row.content,
    createdAt: toIsoString(row.created_at),
  };
}

export async function listStaff(): Promise<AdminStaffMember[]> {
  await ensureDbSchema();
  const pool = getDbPool();
  const res = await pool.query<{
    email: string;
    name: string | null;
    role: string;
    avatar_url: string | null;
    last_login_at: Date | string | null;
    created_at: Date | string;
  }>('SELECT email, name, role, avatar_url, last_login_at, created_at FROM admin_staff ORDER BY created_at ASC');

  return res.rows.map((row) => ({
    email: row.email.toLowerCase(),
    name: row.name ?? undefined,
    role: normalizeAdminRole(row.role),
    avatarUrl: row.avatar_url ?? undefined,
    lastLoginAt: row.last_login_at ? toIsoString(row.last_login_at) : undefined,
    createdAt: toIsoString(row.created_at),
  }));
}

export async function upsertStaff(
  email: string,
  role: AdminRole,
  name?: string,
  avatarUrl?: string
): Promise<AdminStaffMember> {
  await ensureDbSchema();
  const pool = getDbPool();
  const normalizedEmail = email.trim().toLowerCase();

  const res = await pool.query<{
    email: string;
    name: string | null;
    role: string;
    avatar_url: string | null;
    last_login_at: Date | string | null;
    created_at: Date | string;
  }>(
    `INSERT INTO admin_staff (email, name, role, avatar_url, created_at)
     VALUES ($1, $2, $3, $4, NOW())
     ON CONFLICT (email) DO UPDATE
       SET role = EXCLUDED.role,
           name = COALESCE(NULLIF(EXCLUDED.name, ''), admin_staff.name),
           avatar_url = COALESCE(NULLIF(EXCLUDED.avatar_url, ''), admin_staff.avatar_url)
     RETURNING email, name, role, avatar_url, last_login_at, created_at`,
    [normalizedEmail, name?.trim() || null, role, avatarUrl?.trim() || null]
  );

  const row = res.rows[0];
  return {
    email: row.email.toLowerCase(),
    name: row.name ?? undefined,
    role: normalizeAdminRole(row.role),
    avatarUrl: row.avatar_url ?? undefined,
    lastLoginAt: row.last_login_at ? toIsoString(row.last_login_at) : undefined,
    createdAt: toIsoString(row.created_at),
  };
}

export async function touchStaffLogin(
  email: string,
  name?: string,
  avatarUrl?: string
): Promise<void> {
  await ensureDbSchema();
  const pool = getDbPool();
  const normalizedEmail = email.trim().toLowerCase();
  await pool.query(
    `UPDATE admin_staff
     SET last_login_at = NOW(),
         name = COALESCE(NULLIF($2, ''), name),
         avatar_url = COALESCE(NULLIF($3, ''), avatar_url)
     WHERE email = $1`,
    [normalizedEmail, name?.trim() || null, avatarUrl?.trim() || null]
  );
}

export async function deleteStaff(email: string): Promise<boolean> {
  await ensureDbSchema();
  const pool = getDbPool();
  const res = await pool.query('DELETE FROM admin_staff WHERE email = $1', [
    email.trim().toLowerCase(),
  ]);
  return (res.rowCount ?? 0) > 0;
}

export async function findStaffByEmail(email: string): Promise<AdminStaffMember | null> {
  await ensureDbSchema();
  const pool = getDbPool();
  const res = await pool.query<{
    email: string;
    name: string | null;
    role: string;
    avatar_url: string | null;
    last_login_at: Date | string | null;
    created_at: Date | string;
  }>(
    'SELECT email, name, role, avatar_url, last_login_at, created_at FROM admin_staff WHERE email = $1',
    [email.trim().toLowerCase()]
  );

  const row = res.rows[0];
  if (!row) return null;

  return {
    email: row.email.toLowerCase(),
    name: row.name ?? undefined,
    role: normalizeAdminRole(row.role),
    avatarUrl: row.avatar_url ?? undefined,
    lastLoginAt: row.last_login_at ? toIsoString(row.last_login_at) : undefined,
    createdAt: toIsoString(row.created_at),
  };
}

export async function countStaff(): Promise<number> {
  await ensureDbSchema();
  const pool = getDbPool();
  const res = await pool.query<{ cnt: number }>('SELECT COUNT(*)::int AS cnt FROM admin_staff');
  return res.rows[0]?.cnt ?? 0;
}
