# Production Backend Integration & Operations Guide — Shams Al Diyar Contracting

Shams Al Diyar Contracting (`DEMO_MODE = false`) runs as a **production Next.js App Router application** backed by a **standard SQL database** (**MySQL / MariaDB** via `mysql2` for Hostinger, or **PostgreSQL** via `pg`), **Supabase Auth (Google OAuth with server-initiated `@supabase/ssr` PKCE)**, chunked binary attachment persistence in SQL, and server-side SSR hydration.

All TypeScript interfaces referenced below are defined in:
- [`src/types/index.ts`](../src/types/index.ts)
- [`src/lib/server/db.ts`](../src/lib/server/db.ts)
- [`src/lib/server/supabase-auth.ts`](../src/lib/server/supabase-auth.ts)
- [`src/lib/integration-contracts.ts`](../src/lib/integration-contracts.ts)

---

## 1. Production Architecture Overview

| Capability | Production Implementation |
| :--- | :--- |
| **Database & CMS** | Multi-dialect SQL via `mysql2/promise` (Hostinger MySQL / MariaDB) or `pg` Pool (PostgreSQL) in `src/lib/server/db.ts`; schemas in `sql/schema.mysql.sql` and `supabase/schema.sql` |
| **SSR Hydration** | `src/app/[lang]/layout.tsx` (`force-dynamic`) calls `getPublicBootstrapDataSafe()` and hydrates `SiteShell` + `useDemoStore` |
| **Admin Auth & RBAC** | Server-initiated `@supabase/ssr` Google OAuth PKCE (`GET /api/auth/google` → `/auth/callback`) + HMAC-SHA256 signed HTTP-only cookie (`sad_admin_session`) + `admin_staff` table (`admin`, `editor`, `hr_reviewer`, `disabled`) |
| **CV & Quote Files** | Browser uploader (`src/lib/upload-client.ts`) sends single `FormData` (`<= 2 MB`) or `1.5 MB` sequential base64 chunks (`> 2 MB` up to `10 MB`) to `POST /api/public/uploads` -> stored in `attachments` (`LONGBLOB` / `BYTEA`) |
| **Admin File Downloads** | Authenticated `/api/admin/attachments/[id]` streams stored CVs and quotation attachments with `Content-Disposition: attachment` |
| **Public Submissions** | Validated with Zod (`src/validation/forms.ts`) and persisted in `quotation_requests`, `job_applications`, and `contact_enquiries` |

---

## 2. Live API Route Map

### Public & Auth Endpoints
- `GET /api/health` — Checks SQL database schema connectivity (`databaseDialect`: `'mysql' | 'postgres' | 'none'`) and Supabase configuration.
- `GET /api/auth/config` — Returns public Supabase configuration (`supabaseUrl`, `publishableKey`, `isConfigured`).
- `GET /api/auth/google` — Server-initiated `@supabase/ssr` Google OAuth PKCE redirect; writes `sb-*-auth-token-code-verifier` via HTTP `Set-Cookie` (`path=/`, `sameSite=lax`).
- `GET /auth/callback` — Server-side `@supabase/ssr` PKCE code exchange (`exchangeCodeForSession`), verifies `admin_staff` / `ADMIN_GOOGLE_EMAILS`, sets `sad_admin_session`, or redirects to `/not-authorized`.
- `GET / POST / DELETE /api/auth/session` — Reads, verifies/creates (Google Supabase access token or optional fallback credentials), and clears the HTTP-only `sad_admin_session` cookie.
- `GET /api/cms/bootstrap` — Returns live public CMS singletons & collections (`services`, `projects`, `industries`, `vacancies`, `testimonials`, `banners`, `siteSettings`, `seoSettings`).
- `POST /api/public/uploads` — Accepts multipart `FormData` (`<= 2 MB` / `<= 3 MB`) or sequential base64 chunks (`uploadId`, `chunkIndex`, `totalChunks`, `fileName`, `mimeType`, `chunkBase64`) and returns `{ attachment: AttachmentMeta }`.
- `POST /api/public/quotations` — Validates with `quotationFormSchema`, creates a `SAD-QT-XXXXXX` record in `quotation_requests`.
- `POST /api/public/applications` — Validates with `careerApplicationSchema`, stores applicant record + `cvAttachmentId` in `job_applications`.
- `POST /api/public/contact` — Validates with `contactFormSchema`, stores enquiry in `contact_enquiries`.

### Protected Admin Endpoints (Requires valid `sad_admin_session` cookie)
- `GET /api/admin/overview` — Returns all CMS content, submissions, and `admin_staff`.
- `POST / PUT / DELETE /api/admin/services` — Manage services + `revalidatePath('/', 'layout')`.
- `POST / PUT / DELETE /api/admin/projects` — Manage projects + `revalidatePath('/', 'layout')`.
- `POST / PUT / DELETE /api/admin/vacancies` — Manage vacancies + `revalidatePath('/', 'layout')`.
- `POST / PUT / DELETE /api/admin/testimonials` — Manage testimonials + `revalidatePath('/', 'layout')`.
- `POST / PUT / DELETE /api/admin/banners` — Manage banners + `revalidatePath('/', 'layout')`.
- `PUT /api/admin/settings` — Update `site_settings` singleton + `revalidatePath('/', 'layout')`.
- `PUT /api/admin/seo` — Update `seo_settings` singleton + `revalidatePath('/', 'layout')`.
- `PATCH / DELETE /api/admin/submissions` — Update status or delete quotation, application, or contact enquiry records.
- `GET /api/admin/attachments/[id]` — Stream stored binary file for authorized staff.
- `GET / POST / DELETE /api/admin/staff` — Manage authorized staff Google emails and roles (`admin` role required for changes).

---

## 3. Environment Variables Template (`.env.local` / Vercel / Hostinger)

Never commit real credentials, database passwords, or secret keys to Git. Configure these variables in `.env.local` (local), Vercel **Project Settings → Environment Variables**, or Hostinger Node.js environment settings:

```bash
# Public canonical base URL (optional on Vercel; auto-resolves VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL)
NEXT_PUBLIC_SITE_URL=https://shamsaldiyar.qa

# Option A: Hostinger MySQL / MariaDB connection string
DATABASE_URL=mysql://<mysql-user>:<password>@<host>:3306/<mysql-database>

# Option B: Hostinger MySQL / MariaDB discrete variables (used if DATABASE_URL is omitted)
# DB_CONNECTION=mysql
# MYSQL_HOST=<host>
# MYSQL_PORT=3306
# MYSQL_DATABASE=<mysql-database>
# MYSQL_USER=<mysql-user>
# MYSQL_PASSWORD=<password>
# MYSQL_SSL=false

# Option C: PostgreSQL connection string (Supabase / Neon / RDS; POSTGRES_URL & DB_URL also accepted)
# DATABASE_URL=postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres

# Supabase Auth (Google OAuth for Admin Console)
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_PUBLISHABLE_KEY=<your-supabase-publishable-or-anon-key>
SUPABASE_SECRET_KEY=<your-supabase-secret-or-service-role-key>

# Comma-separated Google emails allowed as admins
ADMIN_GOOGLE_EMAILS=owner@example.com,admin@example.com

# Random 32+ byte HMAC secret for signing HTTP-only admin session cookies
SESSION_SECRET=<replace-with-32-byte-random-secret>

# Optional fallback email/password login (leave blank to enforce Google OAuth only)
ADMIN_EMAIL=
ADMIN_PASSWORD=
```

---

## 4. Database & Supabase Google OAuth Setup Checklist

1. **Apply or Auto-Initialize SQL Schema:**
   - `ensureDbSchema()` automatically creates all tables for the active SQL dialect (`MySQL / MariaDB` or `PostgreSQL`) on first request and seeds baseline `site_settings`, `seo_settings`, `services`, `industries`, and `banners` only when `cms_singletons` is empty.
   - For manual schema import:
     - **Hostinger MySQL / phpMyAdmin:** Import [`sql/schema.mysql.sql`](../sql/schema.mysql.sql).
     - **PostgreSQL / Supabase:** Run [`supabase/schema.sql`](../supabase/schema.sql) in the SQL Editor.
2. **Configure Google Provider in Supabase:**
   - In Supabase Dashboard → **Authentication → Providers → Google**, enable Google and paste your Google OAuth Client ID & Client Secret.
   - In Supabase Dashboard → **Authentication → URL Configuration → Redirect URLs**, add:
     - `https://shams-al-diyar-contracting-website.vercel.app/auth/callback`
     - `http://localhost:3000/auth/callback`
3. **Verify First Admin Access:**
   - Add your Google email(s) to `ADMIN_GOOGLE_EMAILS`, or sign in once when `admin_staff` is empty to bootstrap the first owner account as `'admin'`.
   - Manage additional editors (`editor`) and HR reviewers (`hr_reviewer`) from the **Staff & Access** module in `/admin-preview`.
4. **Optional Transactional Email:**
   - `EmailNotificationContract` in `src/lib/integration-contracts.ts` defines the hook points if you later attach Resend / Postmark / SMTP notifications on top of SQL persistence.
5. **Pre-Launch Verification:**
   - Run `npm run typecheck`, `npm run lint`, and `npm run build`.
   - Verify `/api/health` returns `{ ok: true, databaseConfigured: true, databaseDialect: "mysql" | "postgres", supabaseConfigured: true }`.
   - Submit test quotation, CV upload, and contact enquiries, verify they appear in `/admin-preview`, and test attachment downloads.
