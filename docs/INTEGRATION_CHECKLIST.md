# Production Backend Integration Checklist — Shams Al Diyar Contracting

This document specifies how to transition **Shams Al Diyar Contracting** from frontend demonstration mode (`DEMO_MODE = true` in `src/lib/constants.ts`) to a production architecture backed by real authentication, a relational database, private object storage, and transactional email.

All TypeScript interfaces referenced below are already defined in:
- [`src/types/index.ts`](../src/types/index.ts)
- [`src/lib/integration-contracts.ts`](../src/lib/integration-contracts.ts)

---

## 1. Current Demo Architecture vs. Target Production Architecture

| Capability | Current Demo Mode (`DEMO_MODE = true`) | Target Production Implementation |
| :--- | :--- | :--- |
| **State & CMS** | `DemoStoreProvider` (`src/lib/demo-store.tsx`) + `localStorage` (`shams_al_diyar_demo_store_v1`) | Server-side PostgreSQL (e.g., Prisma / Drizzle) via `DatabaseRepositoryContract` |
| **Admin Auth** | Open preview at `/admin-preview` with noindex headers | Session/JWT auth + RBAC via `AuthProviderContract` |
| **CV & Quote Files** | Client-side validation (`src/validation/forms.ts`); metadata-only preview | Private S3 / Cloudflare R2 bucket via `FileStorageContract` & pre-signed URLs |
| **Notifications** | Toast / inline confirmation only; no external email sent | Transactional email (Resend / Postmark / SMTP) via `EmailNotificationContract` |
| **Enquiry / Lead CRM** | Masked PII in browser `localStorage` (`sanitizeStateForStorage`) | Encrypted DB persistence via `QuotationApiContract`, `ApplicationApiContract`, `ContactApiContract` |

---

## 2. Expected API Route Map (`BACKEND_API_ROUTES`)

`src/lib/integration-contracts.ts` exports `BACKEND_API_ROUTES` so client hooks and Next.js Route Handlers (`src/app/api/**/route.ts`) remain aligned:

```ts
export const BACKEND_API_ROUTES = {
  auth: {
    signIn: '/api/auth/signin',
    signOut: '/api/auth/signout',
    session: '/api/auth/session',
  },
  cms: {
    services: '/api/cms/services',
    projects: '/api/cms/projects',
    vacancies: '/api/cms/vacancies',
    settings: '/api/cms/settings',
    seo: '/api/cms/seo',
  },
  submissions: {
    quotations: '/api/submissions/quotations',
    applications: '/api/submissions/applications',
    contact: '/api/submissions/contact',
  },
  storage: {
    uploadCv: '/api/storage/cv-upload',
    signedDownload: '/api/storage/signed-url',
  },
} as const;
```

> **Note:** Also add `/api/cms/banners`, `/api/cms/testimonials`, and a quotation attachment upload endpoint (e.g. `/api/storage/quotation-upload`) if managing banners, testimonials, and multi-file quotation attachments directly through REST routes instead of Server Actions.

---

## 3. Contract-by-Contract Wiring Guide

### 3.1 `AuthProviderContract` & Role-Based Access Control (RBAC)

**Interface (`src/types/index.ts`):**
- `signInWithCredentials(email: string, password: string): Promise<AuthSession>`
- `signOut(): Promise<void>`
- `getCurrentSession(): Promise<AuthSession | null>`

**Session Roles (`AuthSession['role']`):**
- `'admin'` — Full access to all 14 admin modules, site/SEO settings, user management, and destructive deletions.
- `'editor'` — Manage `website-content`, `services`, `projects`, `vacancies`, `testimonials`, `banners`, and `languages`.
- `'hr_reviewer'` — Read/triage `vacancies` and `applications` (including signed CV downloads); restricted from financial/quotation or SEO/system settings.

**Implementation Checklist:**
- [ ] Integrate Auth.js (NextAuth v5) or Clerk with HTTP-only, `Secure`, `SameSite=Lax` cookies.
- [ ] Protect `/admin-preview` (or migrate to `/admin` with Next.js `middleware.ts` redirect to login when unauthenticated).
- [ ] Enforce role checks inside **every** `/api/cms/*`, `/api/submissions/*` (`GET`/`PATCH`), and `/api/storage/signed-url` handler—never rely solely on client UI hiding.
- [ ] Keep `/admin-preview` (and `/admin`) disallowed in `src/app/robots.ts` and `robots: { index: false, follow: false }`.

---

### 3.2 `DatabaseRepositoryContract`

**Interface (`src/types/index.ts`):**
- `listServices(options?: { includePending?: boolean }): Promise<ServiceItem[]>`
- `upsertService(service: ServiceItem): Promise<ServiceItem>`
- `deleteService(serviceId: string): Promise<void>`
- `listProjects(): Promise<ProjectItem[]>`
- `upsertProject(project: ProjectItem): Promise<ProjectItem>`
- `listVacancies(options?: { openOnly?: boolean }): Promise<VacancyItem[]>`
- `upsertVacancy(vacancy: VacancyItem): Promise<VacancyItem>`
- `getSiteSettings(): Promise<SiteSettings>`
- `updateSiteSettings(settings: SiteSettings): Promise<SiteSettings>`
- `getSeoSettings(): Promise<SeoSettings>`
- `updateSeoSettings(seo: SeoSettings): Promise<SeoSettings>`

**Recommended Schema Entities (PostgreSQL / Prisma):**
- [ ] `Service` — stores `slug` (unique), `order`, `status` (`published` | `pending_approval`), bilingual JSONB or columns (`titleEn`/`titleAr`, `shortDescriptionEn`/`Ar`, `fullDescriptionEn`/`Ar`, `categoryEn`/`Ar`, `deliverablesEn`/`Ar`, `specificationsEn`/`Ar`), `image`, `iconName`, `featured`.
- [ ] `Project` — stores `slug` (unique), `status` (`completed` | `ongoing` | `upcoming`), `sector`, bilingual `title`, `category`, `location`, `clientType`, `scope`, `summary`, `image`, `gallery`, `beforeImage`, `afterImage`, `startDate`, `completionDate`, `clientName`, `featured`, `isCaseStudy`.
- [ ] `Vacancy` — stores `slug` (unique), `employmentType` (`full_time` | `contract` | `part_time`), `isOpen`, `postedAt`, bilingual `title`, `department`, `location`, `experienceRequired`, `summary`, `responsibilities`, `requirements`.
- [ ] `Banner` & `Testimonial` — persist `SEED_BANNERS` and future `TestimonialItem` records with `active` / `visible` flags.
- [ ] `SiteSetting` & `SeoSetting` — singleton configuration rows storing `workingHours`, `socialLinks`, `contentOverrides`, `maintenanceNotice`, and `canonicalBaseUrl`.
- [ ] `QuotationRequest`, `JobApplication`, `ContactEnquiry`, `StoredFile` — submission records linked to uploaded storage keys.
- [ ] Seed initial database migration with the 12 `published` and 6 `pending_approval` services from `SEED_SERVICES` in `src/lib/constants.ts`, keeping `projects`, `vacancies`, and `testimonials` empty until management publishes verified records.
- [ ] Call `revalidatePath` / `revalidateTag` on CMS mutations so SSR pages (`/en/*`, `/ar/*`, `/sitemap.xml`) reflect updates immediately.

---

### 3.3 `FileStorageContract` (S3 / Cloudflare R2 for CVs & Quotation Drawings)

**Interface (`src/types/index.ts`):**
- `uploadCvDocument(file: File, applicationId: string): Promise<StoredFileDescriptor>`
- `getSignedDownloadUrl(fileKey: string, expiresInSeconds?: number): Promise<string>`
- `deleteStoredFile(fileKey: string): Promise<void>`

**Shared Policies Already Defined:**
- **CV Upload (`CV_UPLOAD_POLICY` in `src/lib/integration-contracts.ts` & `src/validation/forms.ts`):**
  - Max size: `5 MB` (`5 * 1024 * 1024` bytes)
  - Allowed MIME types: `application/pdf`, `application/msword`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
  - Allowed extensions: `.pdf`, `.doc`, `.docx`
- **Quotation Attachments (`src/validation/forms.ts`):**
  - Max size: `10 MB` per file (`QUOTATION_MAX_FILE_SIZE_BYTES`), max `10` files (`QUOTATION_MAX_FILES`)
  - Allowed extensions: `.pdf`, `.doc`, `.docx`, `.xls`, `.xlsx`, `.dwg`, `.dxf`, `.jpg`, `.jpeg`, `.png`, `.webp`, `.mp4`, `.mov`, `.webm`

**Implementation Checklist:**
- [ ] Provision a **private** S3 or Cloudflare R2 bucket (public read access disabled; server-side encryption enabled).
- [ ] Store objects under deterministic non-guessable prefixes, e.g. `cvs/{year}/{month}/{applicationId}/{uuid}.{ext}` and `quotations/{referenceCode}/{uuid}.{ext}`.
- [ ] Re-validate file size, extension, and magic-byte signature on the server (never trust `file.type` alone).
- [ ] Compute `checksumSha256` (`StoredFileDescriptor.checksumSha256`) and optionally run ClamAV / cloud malware scanning before marking files clean.
- [ ] Issue short-lived pre-signed download URLs (`expiresInSeconds` e.g. `300`) strictly to authenticated `'admin'` / `'hr_reviewer'` sessions via `/api/storage/signed-url`.
- [ ] Implement a scheduled retention cleanup calling `deleteStoredFile(fileKey)` when archived applications or expired quotations pass retention policy.

---

### 3.4 `EmailNotificationContract`

**Interface (`src/types/index.ts`):**
- `sendNotification(payload: EmailNotificationPayload): Promise<{ messageId: string }>`

**Supported Template IDs (`EmailNotificationPayload['templateId']`):**
1. `'quotation_confirmation'` — Auto-acknowledgement to client with `referenceCode` (e.g., `SAD-2026-XXXX`).
2. `'quotation_internal_alert'` — Internal alert to `shamsaldiyar2026@gmail.com` (or configured sales desk) with project location, selected services, and admin review link.
3. `'application_confirmation'` — Applicant confirmation email (no sensitive PII echoed unnecessarily).
4. `'application_internal_alert'` — HR alert with role applied for and admin review link (do **not** attach raw CVs to email if storing securely via signed URLs).
5. `'contact_enquiry_alert'` — Internal notification of general contact form submissions.

**Implementation Checklist:**
- [ ] Configure SPF, DKIM, and DMARC records on the production domain before enabling outbound email.
- [ ] Wire Resend, Postmark, or authenticated SMTP inside a server-only module.
- [ ] Support bilingual (`en` / `ar`) email templates matching the locale the visitor submitted from.

---

### 3.5 Submission Contracts (`QuotationApiContract`, `ApplicationApiContract`, `ContactApiContract`)

**Checklist for Public Form Endpoints (`/api/submissions/*`):**
- [ ] Reuse Zod validation schemas from `src/validation/forms.ts` (`createQuotationFormSchema`, `createCareerApplicationSchema`, `createContactFormSchema`) on the server so client and server validation cannot drift.
- [ ] Add bot protection (e.g., Cloudflare Turnstile) and IP rate limiting (e.g., Upstash Redis / middleware) on all public `POST` endpoints.
- [ ] Generate authoritative `referenceCode` values server-side inside a database transaction (`QuotationApiContract.submitQuotation`).
- [ ] Enforce authenticated RBAC on all `list*` and `update*Status` endpoints.
- [ ] Remove demo masking (`sanitizeStateForStorage` / `isDemoRedacted`) on server responses while keeping access behind authenticated admin/HR sessions.

---

## 4. Environment Variables Template (`.env.local` / Hosting Secrets)

Do not commit real secrets to Git. Configure these variables in your hosting provider (Vercel / Docker / VPS) when enabling backend mode:

```bash
# Runtime Mode
NEXT_PUBLIC_DEMO_MODE=false
NEXT_PUBLIC_SITE_URL=https://shamsaldiyar.qa

# Database (PostgreSQL)
DATABASE_URL=postgresql://user:password@host:5432/shams_al_diyar?sslmode=require

# Authentication (Auth.js / Clerk)
AUTH_SECRET=replace-with-32-byte-random-secret
AUTH_URL=https://shamsaldiyar.qa

# Private Object Storage (S3 / Cloudflare R2)
STORAGE_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
STORAGE_REGION=auto
STORAGE_BUCKET=shams-al-diyar-private-uploads
STORAGE_ACCESS_KEY_ID=
STORAGE_SECRET_ACCESS_KEY=

# Transactional Email (Resend / SMTP)
EMAIL_PROVIDER_API_KEY=
EMAIL_FROM="Shams Al Diyar Contracting <no-reply@shamsaldiyar.qa>"
EMAIL_INTERNAL_NOTIFY_TO=shamsaldiyar2026@gmail.com

# Anti-Spam / Rate Limiting
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

---

## 5. Cutover Checklist (Switching Off Demo Mode)

1. Replace the hardcoded `export const DEMO_MODE = true;` in `src/lib/constants.ts` with `process.env.NEXT_PUBLIC_DEMO_MODE === 'true'` (and verify fallback behavior).
2. Implement server-side adapters satisfying `IntegrationInterfaces` (`createUninitializedBackendAdapter()` in `src/lib/integration-contracts.ts` lists every required method).
3. Update `DemoStoreProvider` or introduce a `ProductionDataProvider` / Server Components data loader so public pages fetch live published services, projects, vacancies, banners, settings, and SEO metadata from `DatabaseRepositoryContract`.
4. Update `src/app/sitemap.ts` and `src/seo/metadata.ts` to read the live `canonicalBaseUrl` and published project slugs from the database.
5. Verify security headers (`next.config.ts` already sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, and `Referrer-Policy: strict-origin-when-cross-origin`; add a strict `Content-Security-Policy` once external script/storage domains are finalized).
6. Run `npm run typecheck`, `npm run lint`, `npm run build`, and end-to-end form submission tests against staging before production DNS cutover.
