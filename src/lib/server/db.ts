import crypto from 'node:crypto';
import mysql from 'mysql2/promise';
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

export type DatabaseDialect = 'mysql' | 'postgres' | 'none';

export interface StoredAttachmentRecord {
  id: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  content: Buffer;
  createdAt: string;
}

/** Minimal pg-like result shape shared by both SQL drivers. */
export interface SqlQueryResult<R> {
  rows: R[];
  rowCount: number;
}

export interface SqlClient {
  query<R = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<SqlQueryResult<R>>;
  release(): void;
}

export interface SqlPool {
  readonly dialect: Exclude<DatabaseDialect, 'none'>;
  query<R = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<SqlQueryResult<R>>;
  connect(): Promise<SqlClient>;
}

const globalForDb = globalThis as unknown as {
  __sadSqlPool?: SqlPool;
  __sadSqlPoolKey?: string;
  __sadEnsureSchemaPromise?: Promise<void>;
  __sadEnsureSchemaKey?: string;
};

/* -------------------------------------------------------------------------- */
/* Dialect detection                                                          */
/* -------------------------------------------------------------------------- */

interface MysqlConnectionConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  ssl: boolean;
}

function envValue(...names: string[]): string {
  for (const name of names) {
    const value = process.env[name]?.trim();
    if (value) return value;
  }
  return '';
}

function isMysqlUrl(url: string): boolean {
  return /^mysql(?:2)?:\/\//i.test(url) || /^mariadb:\/\//i.test(url);
}

function isPostgresUrl(url: string): boolean {
  return /^postgres/i.test(url);
}

/** Returns the first configured connection URL (any SQL dialect). */
export function getDatabaseUrl(): string | null {
  const url = envValue('DATABASE_URL', 'POSTGRES_URL', 'DB_URL');
  return url.length > 0 ? url : null;
}

function resolveMysqlConfig(): MysqlConnectionConfig | null {
  const connection = envValue('DB_CONNECTION').toLowerCase();
  const url = getDatabaseUrl() ?? '';
  const mysqlHost = envValue('MYSQL_HOST');
  const wantsMysql =
    connection === 'mysql' || connection === 'mariadb' || isMysqlUrl(url) || mysqlHost.length > 0;
  if (!wantsMysql) return null;

  // An explicit PostgreSQL driver selection always wins over stray MySQL variables.
  if (connection === 'pgsql' || connection === 'postgres' || connection === 'postgresql') {
    return null;
  }

  const sslFlag = envValue('MYSQL_SSL', 'DB_SSL').toLowerCase();
  const sslFromEnv = sslFlag === 'true' || sslFlag === '1' || sslFlag === 'require';

  if (mysqlHost.length === 0 && isMysqlUrl(url)) {
    try {
      const parsed = new URL(url.replace(/^mariadb:/i, 'mysql:').replace(/^mysql2:/i, 'mysql:'));
      const database = decodeURIComponent(parsed.pathname.replace(/^\//, ''));
      if (parsed.hostname && database) {
        const sslParam = (parsed.searchParams.get('ssl') ?? '').toLowerCase();
        return {
          host: parsed.hostname,
          port: parsed.port ? Number(parsed.port) : 3306,
          user: decodeURIComponent(parsed.username),
          password: decodeURIComponent(parsed.password),
          database,
          ssl: sslFromEnv || sslParam === 'true' || sslParam === '1' || sslParam === 'require',
        };
      }
    } catch {
      return null;
    }
    return null;
  }

  const host = mysqlHost || envValue('DB_HOST');
  const database = envValue('MYSQL_DATABASE', 'DB_DATABASE', 'DB_NAME');
  if (!host || !database) return null;

  return {
    host,
    port: Number(envValue('MYSQL_PORT', 'DB_PORT') || 3306),
    user: envValue('MYSQL_USER', 'DB_USERNAME', 'DB_USER'),
    password: envValue('MYSQL_PASSWORD', 'DB_PASSWORD'),
    database,
    ssl: sslFromEnv,
  };
}

/**
 * Auto-detects the SQL dialect from the environment.
 * - MySQL / MariaDB (Hostinger): `DB_CONNECTION=mysql`, `DATABASE_URL=mysql://...` or `MYSQL_HOST`.
 * - PostgreSQL (Supabase / Neon / RDS): `DATABASE_URL` / `POSTGRES_URL` / `DB_URL` starting with `postgres`.
 */
export function getDatabaseDialect(): DatabaseDialect {
  if (resolveMysqlConfig()) return 'mysql';
  const url = getDatabaseUrl();
  if (url && isPostgresUrl(url)) return 'postgres';
  return 'none';
}

export function isDatabaseConfigured(): boolean {
  return getDatabaseDialect() !== 'none';
}

export function getDatabaseDialectLabel(dialect: DatabaseDialect = getDatabaseDialect()): string {
  if (dialect === 'mysql') return 'MySQL';
  if (dialect === 'postgres') return 'PostgreSQL';
  return 'SQL Database';
}

/* -------------------------------------------------------------------------- */
/* Pool adapters (identical API for MySQL and PostgreSQL)                     */
/* -------------------------------------------------------------------------- */

function toMysqlSql(sql: string, params: unknown[]): { sql: string; params: unknown[] } {
  const ordered: unknown[] = [];
  const text = sql.replace(/\$(\d+)/g, (_match, index: string) => {
    ordered.push(params[Number(index) - 1] ?? null);
    return '?';
  });
  return { sql: text, params: ordered };
}

function normalizeMysqlParam(value: unknown): unknown {
  return value === undefined ? null : value;
}

function createMysqlPool(config: MysqlConnectionConfig): SqlPool {
  const pool = mysql.createPool({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    database: config.database,
    ssl: config.ssl ? { rejectUnauthorized: false } : undefined,
    waitForConnections: true,
    connectionLimit: 5,
    connectTimeout: 10000,
    charset: 'utf8mb4',
    timezone: 'Z',
    dateStrings: false,
    supportBigNumbers: true,
  });

  type Executor = Pick<mysql.Pool, 'query' | 'execute'>;

  async function run<R>(
    executor: Executor,
    sql: string,
    params: unknown[] = []
  ): Promise<SqlQueryResult<R>> {
    const translated = toMysqlSql(sql, params);
    const values = translated.params.map(normalizeMysqlParam) as never[];
    const [result] =
      values.length > 0
        ? await executor.execute(translated.sql, values)
        : await executor.query(translated.sql);

    if (Array.isArray(result)) {
      return { rows: result as unknown as R[], rowCount: result.length };
    }
    const header = result as { affectedRows?: number };
    return { rows: [], rowCount: header.affectedRows ?? 0 };
  }

  return {
    dialect: 'mysql',
    query: <R,>(sql: string, params?: unknown[]) => run<R>(pool, sql, params),
    async connect(): Promise<SqlClient> {
      const connection = await pool.getConnection();
      return {
        query: <R,>(sql: string, params?: unknown[]) => run<R>(connection, sql, params),
        release: () => connection.release(),
      };
    },
  };
}

function createPostgresPool(connectionString: string): SqlPool {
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

  return {
    dialect: 'postgres',
    async query<R>(sql: string, params?: unknown[]): Promise<SqlQueryResult<R>> {
      const res = await pool.query(sql, params as unknown[] | undefined);
      return { rows: res.rows as R[], rowCount: res.rowCount ?? res.rows.length };
    },
    async connect(): Promise<SqlClient> {
      const client = await pool.connect();
      return {
        async query<R>(sql: string, params?: unknown[]): Promise<SqlQueryResult<R>> {
          const res = await client.query(sql, params as unknown[] | undefined);
          return { rows: res.rows as R[], rowCount: res.rowCount ?? res.rows.length };
        },
        release: () => client.release(),
      };
    },
  };
}

/** Returns the shared SQL pool for the detected dialect (MySQL/MariaDB or PostgreSQL). */
export function getDbPool(): SqlPool {
  const dialect = getDatabaseDialect();
  if (dialect === 'none') {
    throw new Error(
      'SQL database is not configured. Set DATABASE_URL (mysql:// or postgresql://), or MYSQL_HOST/MYSQL_DATABASE/MYSQL_USER/MYSQL_PASSWORD.'
    );
  }

  const mysqlConfig = dialect === 'mysql' ? resolveMysqlConfig() : null;
  const key =
    dialect === 'mysql' && mysqlConfig
      ? `mysql:${mysqlConfig.host}:${mysqlConfig.port}:${mysqlConfig.user}:${mysqlConfig.database}`
      : `postgres:${getDatabaseUrl() ?? ''}`;

  if (globalForDb.__sadSqlPool && globalForDb.__sadSqlPoolKey === key) {
    return globalForDb.__sadSqlPool;
  }

  const pool =
    dialect === 'mysql' && mysqlConfig
      ? createMysqlPool(mysqlConfig)
      : createPostgresPool(getDatabaseUrl() as string);

  globalForDb.__sadSqlPool = pool;
  globalForDb.__sadSqlPoolKey = key;
  return pool;
}

/* -------------------------------------------------------------------------- */
/* Schema                                                                     */
/* -------------------------------------------------------------------------- */

const POSTGRES_SCHEMA_STATEMENTS = [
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

// MySQL 5.7+ / MariaDB 10.3+. JSON documents are stored as LONGTEXT (parsed in app code),
// binary files as LONGBLOB, and every key column is a bounded VARCHAR so it can be indexed.
const MYSQL_SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS cms_singletons (
    \`key\` VARCHAR(191) NOT NULL PRIMARY KEY,
    data LONGTEXT NOT NULL,
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS cms_items (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    kind VARCHAR(64) NOT NULL,
    slug VARCHAR(191) NULL,
    data LONGTEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE KEY cms_items_kind_slug_uidx (kind, slug),
    KEY cms_items_kind_sort_idx (kind, sort_order, updated_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS admin_staff (
    email VARCHAR(191) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NULL,
    role VARCHAR(32) NOT NULL DEFAULT 'admin',
    avatar_url TEXT NULL,
    last_login_at DATETIME(3) NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS attachments (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    file_name VARCHAR(512) NOT NULL,
    mime_type VARCHAR(255) NOT NULL,
    size_bytes INT NOT NULL,
    content LONGBLOB NOT NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS upload_chunks (
    upload_id VARCHAR(191) NOT NULL,
    chunk_index INT NOT NULL,
    file_name VARCHAR(512) NOT NULL,
    mime_type VARCHAR(255) NOT NULL,
    total_chunks INT NOT NULL,
    data LONGBLOB NOT NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    PRIMARY KEY (upload_id, chunk_index)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS job_applications (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    vacancy_id VARCHAR(191) NULL,
    vacancy_title VARCHAR(512) NOT NULL,
    applicant_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(64) NOT NULL,
    whatsapp VARCHAR(64) NULL,
    department VARCHAR(255) NULL,
    qualifications TEXT NULL,
    nationality VARCHAR(128) NULL,
    years_experience INT NOT NULL DEFAULT 0,
    current_location VARCHAR(255) NOT NULL,
    cover_note TEXT NULL,
    cv_attachment_id VARCHAR(191) NULL,
    cv_file_name VARCHAR(512) NULL,
    cv_file_size_bytes INT NULL,
    cv_mime_type VARCHAR(255) NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'submitted',
    metadata LONGTEXT NOT NULL,
    submitted_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    KEY job_applications_submitted_at_idx (submitted_at),
    CONSTRAINT job_applications_cv_fk FOREIGN KEY (cv_attachment_id)
      REFERENCES attachments(id) ON DELETE SET NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS quotation_requests (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    reference_code VARCHAR(64) NOT NULL UNIQUE,
    client_name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255) NULL,
    company_name VARCHAR(255) NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(64) NOT NULL,
    whatsapp VARCHAR(64) NULL,
    service_ids LONGTEXT NOT NULL,
    industry_sector VARCHAR(255) NULL,
    project_location VARCHAR(512) NOT NULL,
    estimated_area_sqm VARCHAR(128) NULL,
    target_timeline VARCHAR(255) NULL,
    expected_start_date VARCHAR(64) NULL,
    budget_range VARCHAR(255) NULL,
    attachments LONGTEXT NOT NULL,
    attachment_names LONGTEXT NOT NULL,
    scope_details TEXT NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'new',
    metadata LONGTEXT NOT NULL,
    submitted_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    KEY quotation_requests_submitted_at_idx (submitted_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS contact_enquiries (
    id VARCHAR(191) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(64) NULL,
    subject VARCHAR(512) NOT NULL,
    message TEXT NOT NULL,
    preferred_channel VARCHAR(32) NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'new',
    metadata LONGTEXT NOT NULL,
    submitted_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    KEY contact_enquiries_submitted_at_idx (submitted_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
];

/** Dialect-aware identifier for the reserved word `key` (cms_singletons.key). */
function keyColumn(pool: SqlPool): string {
  return pool.dialect === 'mysql' ? '`key`' : 'key';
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

/** Parses a JSON column: PostgreSQL JSONB yields objects, MySQL LONGTEXT yields strings. */
function parseJsonColumn<T>(value: unknown, fallback: T): T {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }
  if (Buffer.isBuffer(value)) {
    try {
      return JSON.parse(value.toString('utf8')) as T;
    } catch {
      return fallback;
    }
  }
  return value as T;
}

/** Date parameter accepted by both mysql2 (DATETIME) and pg (TIMESTAMPTZ). */
function toDbDate(value: string | Date): Date {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

function normalizeAdminRole(role: unknown): AdminRole {
  if (role === 'admin' || role === 'editor' || role === 'hr_reviewer' || role === 'disabled') {
    return role;
  }
  return 'admin';
}

/**
 * Ensures the SQL schema exists (MySQL/MariaDB or PostgreSQL) and seeds baseline CMS
 * records ONLY when `cms_singletons` is completely empty. Cached per cold start.
 */
export async function ensureDbSchema(): Promise<void> {
  const dialectKey = getDatabaseDialect();
  if (globalForDb.__sadEnsureSchemaPromise && globalForDb.__sadEnsureSchemaKey === dialectKey) {
    return globalForDb.__sadEnsureSchemaPromise;
  }

  const run = (async () => {
    const pool = getDbPool();
    const client = await pool.connect();
    const isMysql = pool.dialect === 'mysql';
    const keyCol = keyColumn(pool);
    const insertIgnore = isMysql ? 'INSERT IGNORE INTO' : 'INSERT INTO';
    const onConflictNothing = isMysql ? '' : 'ON CONFLICT DO NOTHING';

    try {
      const statements = isMysql ? MYSQL_SCHEMA_STATEMENTS : POSTGRES_SCHEMA_STATEMENTS;
      for (const stmt of statements) {
        await client.query(stmt);
      }

      const countRes = await client.query<{ cnt: number | string }>(
        'SELECT COUNT(*) AS cnt FROM cms_singletons'
      );
      const singletonCount = Number(countRes.rows[0]?.cnt ?? 0);

      if (singletonCount === 0) {
        await client.query('BEGIN');
        try {
          const now = new Date();

          await client.query(
            `${insertIgnore} cms_singletons (${keyCol}, data, updated_at)
             VALUES ($1, $2, $3) ${onConflictNothing}`,
            ['site_settings', JSON.stringify(DEFAULT_SITE_SETTINGS), now]
          );

          await client.query(
            `${insertIgnore} cms_singletons (${keyCol}, data, updated_at)
             VALUES ($1, $2, $3) ${onConflictNothing}`,
            ['seo_settings', JSON.stringify(DEFAULT_SEO_SETTINGS), now]
          );

          for (const service of SEED_SERVICES) {
            await client.query(
              `${insertIgnore} cms_items (id, kind, slug, data, sort_order, updated_at)
               VALUES ($1, 'services', $2, $3, $4, $5) ${onConflictNothing}`,
              [service.id, service.slug, JSON.stringify(service), service.order, now]
            );
          }

          for (let i = 0; i < SEED_INDUSTRIES.length; i++) {
            const industry = SEED_INDUSTRIES[i];
            await client.query(
              `${insertIgnore} cms_items (id, kind, slug, data, sort_order, updated_at)
               VALUES ($1, 'industries', $2, $3, $4, $5) ${onConflictNothing}`,
              [industry.id, industry.slug, JSON.stringify(industry), i + 1, now]
            );
          }

          for (let i = 0; i < SEED_BANNERS.length; i++) {
            const banner = SEED_BANNERS[i];
            await client.query(
              `${insertIgnore} cms_items (id, kind, slug, data, sort_order, updated_at)
               VALUES ($1, 'banners', NULL, $2, $3, $4) ${onConflictNothing}`,
              [banner.id, JSON.stringify(banner), i + 1, now]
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
    globalForDb.__sadEnsureSchemaPromise = undefined;
    throw err;
  });

  globalForDb.__sadEnsureSchemaPromise = run;
  globalForDb.__sadEnsureSchemaKey = dialectKey;
  return run;
}


export async function getPublicBootstrapData(): Promise<PublicBootstrapData> {
  await ensureDbSchema();
  const pool = getDbPool();

  const [singletonsRes, itemsRes] = await Promise.all([
    pool.query<{ key: string; data: unknown }>(
      `SELECT ${keyColumn(pool)}, data FROM cms_singletons`
    ),
    pool.query<{ id: string; kind: string; data: unknown; sort_order: number }>(
      'SELECT id, kind, data, sort_order FROM cms_items ORDER BY sort_order ASC, updated_at DESC'
    ),
  ]);

  let siteSettings: SiteSettings = DEFAULT_SITE_SETTINGS;
  let seoSettings: SeoSettings = DEFAULT_SEO_SETTINGS;

  for (const singletonRow of singletonsRes.rows) {
    const row = { key: singletonRow.key, data: parseJsonColumn<unknown>(singletonRow.data, null) };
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

  for (const itemRow of itemsRes.rows) {
    const data = parseJsonColumn<unknown>(itemRow.data, null);
    if (!data || typeof data !== 'object') continue;
    switch (itemRow.kind) {
      case 'services':
        services.push(data as ServiceItem);
        break;
      case 'projects':
        projects.push(data as ProjectItem);
        break;
      case 'industries':
        industries.push(data as IndustryItem);
        break;
      case 'vacancies':
        vacancies.push(data as VacancyItem);
        break;
      case 'testimonials':
        testimonials.push(data as TestimonialItem);
        break;
      case 'banners':
        banners.push(data as BannerItem);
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
 * If the SQL database is unconfigured or unreachable during `next build`, safely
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
      '[db] Falling back to baseline seed data because the SQL database is unreachable:',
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
      service_ids: string[] | string | null;
      industry_sector: string | null;
      project_location: string;
      estimated_area_sqm: string | null;
      target_timeline: string | null;
      expected_start_date: string | null;
      budget_range: string | null;
      attachments: AttachmentMeta[] | string | null;
      attachment_names: { name: string; category: string; sizeBytes: number }[] | string | null;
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
    serviceIds: parseJsonColumn<string[]>(row.service_ids, []),
    industrySector: row.industry_sector ?? undefined,
    projectLocation: row.project_location,
    estimatedAreaSqm: row.estimated_area_sqm ?? undefined,
    targetTimeline: row.target_timeline ?? undefined,
    expectedStartDate: row.expected_start_date ?? undefined,
    budgetRange: row.budget_range ?? undefined,
    attachments: parseJsonColumn<AttachmentMeta[]>(row.attachments, []),
    attachmentNames: parseJsonColumn<{ name: string; category: string; sizeBytes: number }[]>(
      row.attachment_names,
      []
    ),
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
  const now = new Date();
  if (pool.dialect === 'mysql') {
    await pool.query(
      `INSERT INTO cms_singletons (\`key\`, data, updated_at)
       VALUES ($1, $2, $3)
       ON DUPLICATE KEY UPDATE data = VALUES(data), updated_at = VALUES(updated_at)`,
      [key, JSON.stringify(data), now]
    );
  } else {
    await pool.query(
      `INSERT INTO cms_singletons (key, data, updated_at)
       VALUES ($1, $2, $3)
       ON CONFLICT (key) DO UPDATE
         SET data = EXCLUDED.data,
             updated_at = EXCLUDED.updated_at`,
      [key, JSON.stringify(data), now]
    );
  }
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
  const now = new Date();
  const params = [id, kind, cleanSlug, JSON.stringify(data), sortOrder, now];
  if (pool.dialect === 'mysql') {
    await pool.query(
      `INSERT INTO cms_items (id, kind, slug, data, sort_order, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON DUPLICATE KEY UPDATE
         kind = VALUES(kind),
         slug = VALUES(slug),
         data = VALUES(data),
         sort_order = VALUES(sort_order),
         updated_at = VALUES(updated_at)`,
      params
    );
  } else {
    await pool.query(
      `INSERT INTO cms_items (id, kind, slug, data, sort_order, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (id) DO UPDATE
         SET kind = EXCLUDED.kind,
             slug = EXCLUDED.slug,
             data = EXCLUDED.data,
             sort_order = EXCLUDED.sort_order,
             updated_at = EXCLUDED.updated_at`,
      params
    );
  }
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

  await pool.query(
    `INSERT INTO quotation_requests (
       id, reference_code, client_name, contact_person, company_name,
       email, phone, whatsapp, service_ids, industry_sector, project_location,
       estimated_area_sqm, target_timeline, expected_start_date, budget_range,
       attachments, attachment_names, scope_details, status, metadata, submitted_at
     ) VALUES (
       $1, $2, $3, $4, $5,
       $6, $7, $8, $9, $10, $11,
       $12, $13, $14, $15,
       $16, $17, $18, $19, $20, $21
     )`,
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
      toDbDate(submittedAt),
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
    submittedAt: toIsoString(submittedAt),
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

  await pool.query(
    `INSERT INTO job_applications (
       id, vacancy_id, vacancy_title, applicant_name, email, phone, whatsapp,
       department, qualifications, nationality, years_experience, current_location,
       cover_note, cv_attachment_id, cv_file_name, cv_file_size_bytes, cv_mime_type,
       status, metadata, submitted_at
     ) VALUES (
       $1, $2, $3, $4, $5, $6, $7,
       $8, $9, $10, $11, $12,
       $13, $14, $15, $16, $17,
       $18, $19, $20
     )`,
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
      toDbDate(submittedAt),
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
    submittedAt: toIsoString(submittedAt),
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

  await pool.query(
    `INSERT INTO contact_enquiries (
       id, name, email, phone, subject, message, preferred_channel,
       status, metadata, submitted_at
     ) VALUES (
       $1, $2, $3, $4, $5, $6, $7,
       $8, $9, $10
     )`,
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
      toDbDate(submittedAt),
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
    submittedAt: toIsoString(submittedAt),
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
  const params = [
    input.uploadId,
    input.chunkIndex,
    input.fileName,
    input.mimeType,
    input.totalChunks,
    input.data,
    new Date(),
  ];
  if (pool.dialect === 'mysql') {
    await pool.query(
      `INSERT INTO upload_chunks (
         upload_id, chunk_index, file_name, mime_type, total_chunks, data, created_at
       ) VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON DUPLICATE KEY UPDATE
         file_name = VALUES(file_name),
         mime_type = VALUES(mime_type),
         total_chunks = VALUES(total_chunks),
         data = VALUES(data),
         created_at = VALUES(created_at)`,
      params
    );
  } else {
    await pool.query(
      `INSERT INTO upload_chunks (
         upload_id, chunk_index, file_name, mime_type, total_chunks, data, created_at
       ) VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (upload_id, chunk_index) DO UPDATE
         SET file_name = EXCLUDED.file_name,
             mime_type = EXCLUDED.mime_type,
             total_chunks = EXCLUDED.total_chunks,
             data = EXCLUDED.data,
             created_at = EXCLUDED.created_at`,
      params
    );
  }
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
    const combined = Buffer.concat(
      chunksRes.rows.map((row) =>
        Buffer.isBuffer(row.data) ? row.data : Buffer.from(row.data as Uint8Array)
      )
    );
    const id = attachmentId?.trim() || generateEntityId('att');

    await client.query(
      `INSERT INTO attachments (id, file_name, mime_type, size_bytes, content, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [id, fileName, mimeType, combined.length, combined, new Date()]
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
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [id, input.fileName, mimeType, input.content.length, input.content, new Date()]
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
    content: Buffer.isBuffer(row.content)
      ? row.content
      : Buffer.from(row.content as Uint8Array),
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
  const params = [
    normalizedEmail,
    name?.trim() || null,
    role,
    avatarUrl?.trim() || null,
    new Date(),
  ];

  if (pool.dialect === 'mysql') {
    await pool.query(
      `INSERT INTO admin_staff (email, name, role, avatar_url, created_at)
       VALUES ($1, $2, $3, $4, $5)
       ON DUPLICATE KEY UPDATE
         role = VALUES(role),
         name = COALESCE(NULLIF(VALUES(name), ''), name),
         avatar_url = COALESCE(NULLIF(VALUES(avatar_url), ''), avatar_url)`,
      params
    );
  } else {
    await pool.query(
      `INSERT INTO admin_staff (email, name, role, avatar_url, created_at)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (email) DO UPDATE
         SET role = EXCLUDED.role,
             name = COALESCE(NULLIF(EXCLUDED.name, ''), admin_staff.name),
             avatar_url = COALESCE(NULLIF(EXCLUDED.avatar_url, ''), admin_staff.avatar_url)`,
      params
    );
  }

  const saved = await findStaffByEmail(normalizedEmail);
  if (saved) return saved;
  return {
    email: normalizedEmail,
    name: name?.trim() || undefined,
    role,
    avatarUrl: avatarUrl?.trim() || undefined,
    createdAt: new Date().toISOString(),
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
     SET last_login_at = $4,
         name = COALESCE(NULLIF($2, ''), name),
         avatar_url = COALESCE(NULLIF($3, ''), avatar_url)
     WHERE email = $1`,
    [normalizedEmail, name?.trim() || null, avatarUrl?.trim() || null, new Date()]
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
  const res = await pool.query<{ cnt: number | string }>(
    'SELECT COUNT(*) AS cnt FROM admin_staff'
  );
  return Number(res.rows[0]?.cnt ?? 0);
}
