# Production Backend Integration & Operations Guide — Shams Al Diyar Contracting

Shams Al Diyar Contracting (`DEMO_MODE = false`) runs as a **production Next.js App Router application** backed by **PostgreSQL** (`pg`), **Supabase Auth (Google OAuth)**, chunked binary attachment persistence in PostgreSQL, and server-side SSR hydration.

All TypeScript interfaces referenced below are defined in:
- [`src/types/index.ts`](../src/types/index.ts)
- [`src/lib/server/db.ts`](../src/lib/server/db.ts)
- [`src/lib/server/supabase-auth.ts`](../src/lib/server/supabase-auth.ts)
- [`src/lib/integration-contracts.ts`](../src/lib/integration-contracts.ts)

---

## 1. Production Architecture Overview

| Capability | Production Implementation |
| :--- | :--- |
| **Database & CMS** | PostgreSQL via `pg` Pool (`src/lib/server/db.ts`), schema in `supabase/schema.sql` (`cms_singletons`, `cms_items`) |
| **SSR Hydration** | `src/app/[lang]/layout.tsx` (`force-dynamic`) calls `getPublicBootstrapDataSafe()` and hydrates `SiteShell` + `useDemoStore` |
| **Admin Auth & RBAC** | Supabase Google OAuth (`POST /api/auth/session`) + HMAC-SHA256 signed HTTP-only cookie (`sad_admin_session`) + `admin_staff` table (`admin`, `editor`, `hr_reviewer`, `disabled`) |
| **CV & Quote Files** | Browser uploader (`src/lib/upload-client.ts`) sends single `FormData` (`<= 2 MB`) or `1.5 MB` sequential base64 chunks (`> 2 MB` up to `10 MB`) to `POST /api/public/uploads` -> stored in `attachments` (`BYTEA`) |
| **Admin File Downloads** | Authenticated `/api/admin/attachments/[id]` streams stored CVs and quotation attachments with `Content-Disposition: attachment` |
| **Public Submissions** | Validated with Zod (`src/validation/forms.ts`) and persisted in `quotation_requests`, `job_applications`, and `contact_enquiries` |

---

## 2. Live API Route Map

### Public & Auth Endpoints
- `GET /api/health` — Checks PostgreSQL schema connectivity and Supabase configuration.
- `GET /api/auth/config` — Returns public Supabase configuration (`supabaseUrl`, `publishableKey`, `isConfigured`).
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

## 3. Environment Variables Template (`.env.local` / Vercel Environment Variables)

Never commit real credentials, database passwords, or secret keys to Git. Configure these variables in `.env.local` (local) or Vercel **Project Settings → Environment Variables**:

```bash
# Public canonical base URL (optional on Vercel; auto-resolves VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL)
NEXT_PUBLIC_SITE_URL=https://shamsaldiyar.qa

# PostgreSQL connection string (Supabase / Neon / RDS)
# Accepted aliases: DATABASE_URL, POSTGRES_URL, DB_URL
DATABASE_URL=postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres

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

## 4. Supabase Google OAuth & Database Setup Checklist

1. **Apply or Auto-Initialize Schema:**
   - `ensureDbSchema()` automatically creates all tables in `supabase/schema.sql` on first request and seeds baseline `site_settings`, `seo_settings`, `services`, `industries`, and `banners` only when `cms_singletons` is empty.
   - You may also run `supabase/schema.sql` directly inside the Supabase SQL Editor.
2. **Configure Google Provider in Supabase:**
   - In Supabase Dashboard → **Authentication → Providers → Google**, enable Google and paste your Google OAuth Client ID & Client Secret.
   - In Supabase Dashboard → **Authentication → URL Configuration → Redirect URLs**, add:
     - `http://localhost:3000/admin-preview/auth/callback`
     - `https://<your-vercel-domain>/admin-preview/auth/callback`
3. **Verify First Admin Access:**
   - Add your Google email(s) to `ADMIN_GOOGLE_EMAILS`, or sign in once when `admin_staff` is empty to bootstrap the first owner account as `'admin'`.
   - Manage additional editors (`editor`) and HR reviewers (`hr_reviewer`) from the **Staff & Access** module in `/admin-preview`.
4. **Optional Transactional Email:**
   - `EmailNotificationContract` in `src/lib/integration-contracts.ts` defines the hook points if you later attach Resend / Postmark / SMTP notifications on top of PostgreSQL persistence.
5. **Pre-Launch Verification:**
   - Run `npm run typecheck`, `npm run lint`, and `npm run build`.
   - Verify `/api/health` returns `{ ok: true, databaseConfigured: true, supabaseConfigured: true }`.
   - Submit test quotation, CV upload, and contact enquiries, verify they appear in `/admin-preview`, and test attachment downloads.
