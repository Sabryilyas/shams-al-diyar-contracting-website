<p align="center">
  <img src="laravel/public/images/brand/shams-al-diyar-logo.jpeg" width="110" alt="Shams Al Diyar Contracting logo">
</p>

<h1 align="center">Shams Al Diyar Contracting<br>شمس الديار للمقاولات</h1>

<p align="center">
  <strong>Built on experience. &nbsp; · &nbsp; مبنية على الخبرة.</strong><br>
  Doha, Qatar
</p>

<p align="center">
  <a href="#run-locally">Quick start</a> &nbsp;·&nbsp;
  <a href="#staff-access">Staff access</a> &nbsp;·&nbsp;
  <a href="#testing">Tests</a> &nbsp;·&nbsp;
  <a href="laravel/VERCEL.md">Vercel setup</a>
</p>

| English | العربية |
| :---: | :---: |
| [![English homepage with the quotation and services buttons](docs/previews/home-en.jpg)](docs/previews/home-en.jpg) | [![الصفحة الرئيسية باللغة العربية مع خيارات طلب عرض سعر واستكشاف الخدمات](docs/previews/home-ar.jpg)](docs/previews/home-ar.jpg) |

Visitors can explore construction services, request quotations, send enquiries and apply for jobs in English or Arabic. Staff use a protected dashboard to publish bilingual content, review submissions and download private documents.

> [!IMPORTANT]
> The repository root runs the **Next.js 16 + Multi-Dialect SQL (Hostinger MySQL / MariaDB or PostgreSQL) + Supabase Google OAuth** production web application (`DEMO_MODE = false`), with a standalone [`laravel/`](laravel/) edition also included (SQLite for local development, MySQL/PostgreSQL for production).

## Technology

| Component | Implementation |
| --- | --- |
| Backend | Laravel 13 and PHP 8.5 |
| Frontend | Blade, HTML, CSS and plain JavaScript with Arabic right-to-left layouts |
| SQL database | SQLite for local development, PostgreSQL for Vercel |
| Admin | Session authentication and role checks across 14 dashboard modules |
| Documents | Encrypted SQL storage, file signature checks and five-minute signed downloads |
| Notifications | SQL-backed queue with optional SMTP delivery |

## Run locally

Install PHP 8.5 and Composer. Enable PDO SQLite, SQLite3, fileinfo, mbstring, OpenSSL, XML, cURL and Zip. Laravel serves the CSS and JavaScript directly, so you can skip npm.

### First run

From the repository root, run these commands in PowerShell.

```powershell
Set-Location laravel
composer install --no-dev --prefer-dist
if (!(Test-Path .env)) { Copy-Item .env.example .env }
if (!(Test-Path database/database.sqlite)) { New-Item -ItemType File database/database.sqlite }
if (Select-String -Quiet -Path .env -Pattern '^APP_KEY=$') { php artisan key:generate }
php artisan migrate
composer dev
```

For later runs, use `composer dev` from `laravel/`. Press **Ctrl+C** to stop the server. After pulling database changes, run `php artisan migrate`.

> [!WARNING]
> Keep your existing `APP_KEY` and back it up separately. Replacing it can make encrypted submissions and documents unreadable.

### Local pages

| Local page | English | Arabic |
| --- | --- | --- |
| Home | [/en](http://127.0.0.1:8000/en) | [/ar](http://127.0.0.1:8000/ar) |
| Request a quote | [/en/request-quote](http://127.0.0.1:8000/en/request-quote) | [/ar/request-quote](http://127.0.0.1:8000/ar/request-quote) |
| Careers | [/en/careers](http://127.0.0.1:8000/en/careers) | [/ar/careers](http://127.0.0.1:8000/ar/careers) |
| Contact | [/en/contact](http://127.0.0.1:8000/en/contact) | [/ar/contact](http://127.0.0.1:8000/ar/contact) |

## Staff access

There is no default administrator account. Open a second terminal in `laravel/` and replace the example address with your staff email.

```powershell
php artisan staff:set admin@example.org admin
```

Enter a password at the private prompt, then sign in to the [admin dashboard](http://127.0.0.1:8000/admin-preview). Running this command for an existing account resets its password and revokes its previous sessions.

| Role | Access |
| --- | --- |
| `admin` | All modules, private inboxes, settings and CMS deletion |
| `editor` | Bilingual content, services, projects, vacancies, testimonials, banners and languages |
| `hr_reviewer` | Vacancies, job applications, recruitment status and CV downloads |

## Testing

Run the [integration suite](laravel/tests/local.php) from `laravel/` with uncached configuration and PHP's `proc_open` enabled.

```sh
composer test
```

The suite uses a temporary SQLite database and in-memory mail. It checks both languages, form validation, staff permissions, document uploads and downloads, CMS updates and retention.

## Vercel deployment

1. Set **Root Directory** to `laravel` and **Framework Preset** to `Other`.
2. Follow the [PostgreSQL and Vercel guide](laravel/VERCEL.md) to configure secrets, apply migrations and create the first staff account.
3. Configure SMTP and the notification recipient for live delivery. The default mail transport keeps messages in memory.

## Documentation

- [Laravel setup, uploads, mail and operations](laravel/README.md)
- [Vercel configuration and PostgreSQL setup](laravel/VERCEL.md)
- [Content approval checklist](docs/CONTENT_APPROVAL.md) · [Asset credits](docs/ASSET_CREDITS.md)

---

## Company information

<details>
<summary>Company history, contact details and brand colours</summary>

| Field | Value |
| :--- | :--- |
| **Company Name (EN / AR)** | Shams Al Diyar Contracting / شمس الديار للمقاولات |
| **Owner** | Anura Thotawattage |
| **Sri Lanka Roots** | Since 2004 |
| **Qatar Establishment** | 2026 (Doha, Qatar) |
| **Phone / WhatsApp** | [+974 7064 9127](https://wa.me/97470649127) |
| **Email** | [shamsaldiyar2026@gmail.com](mailto:shamsaldiyar2026@gmail.com) |
| **Office Address** | Floor 1, Apartment 3, Building 6, Street 652, Doha, Qatar |
| **Brand Palette** | Primary Navy `#082840`, Deep Contrast `#061B2C`, Champagne Gold `#C49A35`, Light Surface `#F4F5F6`, Body Text `#485563` |

</details>

---

## Next.js Production Application (Repository Root)

The root Next.js App Router application runs with **`DEMO_MODE = false`**, live **SQL** CMS & submission persistence (`src/lib/server/db.ts` supporting **Hostinger MySQL / MariaDB** via `mysql2` and **PostgreSQL** via `pg`), server-initiated **Supabase Google OAuth PKCE** (`GET /api/auth/google` → `/auth/callback`), chunked binary file uploads (`src/lib/upload-client.ts` → `POST /api/public/uploads`), and dynamic SSR hydration.

### Tech Stack

- **Framework:** Next.js `16.5.3` (App Router)
- **UI & Language:** React `19.3.1`, TypeScript `6.0.3`
- **Database & Auth:** MySQL / MariaDB (`mysql2`) & PostgreSQL (`pg`), Supabase Auth (server-initiated `@supabase/ssr` PKCE Google OAuth + HMAC-SHA256 HTTP-only sessions)
- **Styling:** Tailwind CSS `4.3.5` (`@tailwindcss/postcss`)
- **Forms & Validation:** `react-hook-form` `7.94.0`, `zod` `4.6.7`, `@hookform/resolvers` `7.0.24`
- **Motion & Icons:** `framer-motion` `15.0.3`, `lucide-react` `1.94.0`
- **Fonts:** `Plus Jakarta Sans` (English / LTR) and `IBM Plex Sans Arabic` (Arabic / RTL) via `@fontsource`

---

## Directory Structure

```text
shams-al-diyar-contracting-website/
├── docs/
│   ├── ASSET_CREDITS.md             # Verification log & license credits for all 26 local images
│   ├── CONTENT_APPROVAL.md          # Management sign-off register prior to production launch
│   └── INTEGRATION_CHECKLIST.md     # Production PostgreSQL, Supabase Auth & API checklist
├── public/
│   └── images/                      # Brand logo, WhatsApp logo, hero, services & industry assets
├── sql/
│   └── schema.mysql.sql             # Idempotent MySQL / MariaDB schema for Hostinger phpMyAdmin import
├── supabase/
│   └── schema.sql                   # Idempotent PostgreSQL schema for CMS, submissions, staff & attachments
├── src/
│   ├── app/
│   │   ├── [lang]/                  # Locale-prefixed SSR routes ('en' | 'ar', force-dynamic DB hydration)
│   │   ├── admin-preview/           # Protected Admin Console & /login (Google OAuth)
│   │   ├── auth/callback/           # Server-side @supabase/ssr PKCE OAuth callback route
│   │   ├── not-authorized/          # Unauthorized Google account page
│   │   ├── api/                     # /health, /auth/*, /cms/bootstrap, /public/*, and /admin/* routes
│   │   ├── globals.css
│   │   ├── layout.tsx               # Root layout & Store Provider
│   │   ├── page.tsx                 # Redirects '/' -> '/en'
│   │   ├── robots.ts                # Generates /robots.txt (disallows /admin-preview)
│   │   └── sitemap.ts               # Dynamic /sitemap.xml from PostgreSQL services & projects
│   ├── components/
│   │   ├── about/                   # About page view
│   │   ├── admin/                   # AdminShell, AdminDashboard, StaffModule & CMS/CRM modules
│   │   ├── careers/                 # CareersView & CareersApplicationForm (with CV upload)
│   │   ├── contact/                 # ContactView & ContactForm
│   │   ├── home/                    # HomeView & homepage sections
│   │   ├── industries/              # IndustriesView
│   │   ├── layout/                  # Header, Footer, MobileNav, SiteShell (SSR DB hydration), LanguageSelector
│   │   ├── projects/                # ProjectsView, ProjectDetailView, ImageGallery, BeforeAfterSlider
│   │   ├── quality/                 # QualitySafetyView
│   │   ├── quotation/               # QuotationView & QuotationForm (with chunked file upload)
│   │   ├── services/                # ServicesOverviewView & ServiceDetailView
│   │   └── shared/                  # PageHero, SectionHeading, CTASection, FileUploader, cards & icons
│   ├── data/
│   │   └── corporate-content.ts     # Approach steps, service FAQs/process, role categories, HSE pillars
│   ├── i18n/
│   │   ├── dictionaries.ts          # Full EN and AR production copy dictionaries
│   │   └── use-dictionary.ts        # Locale validation & localized helpers
│   ├── lib/
│   │   ├── constants.ts             # DEMO_MODE = false, COMPANY_FACTS, baseline seed data
│   │   ├── demo-store.tsx           # SQL-backed React Context & async API client hooks
│   │   ├── upload-client.ts         # Browser file uploader (FormData <=2MB, 1.5MB base64 chunks >2MB)
│   │   ├── supabase/                # @supabase/ssr browser client, server client & config helpers
│   │   ├── supabase-browser.ts      # Re-export of @supabase/ssr browser Google OAuth helper
│   │   └── server/
│   │       ├── db.ts                # Multi-dialect SQL Pool (MySQL/MariaDB & PostgreSQL), schema & queries
│   │       └── supabase-auth.ts     # Server token verification, staff RBAC & HTTP-only cookie signing
│   ├── seo/
│   │   └── metadata.ts              # Bilingual metadata builder, hreflang alternates & Schema.org JSON-LD
│   ├── types/
│   │   └── index.ts                 # Domain models, AdminStaffMember, AttachmentMeta & bootstrap contracts
│   └── validation/
│       └── forms.ts                 # Zod schemas and CV / quotation file upload validators
├── .env.example
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Implemented Routes

| Route | Purpose | Notes |
| :--- | :--- | :--- |
| `/` | Root entry | Redirects to `/en` |
| `/en`, `/ar` | Localized Home | Full RTL (`dir="rtl"`) and Arabic typography on `/ar/*`, SSR-hydrated from PostgreSQL |
| `/en/about`, `/ar/about` | Company Overview | Sri Lanka 2004 roots, Qatar 2026 establishment, Mission & Vision, Leadership |
| `/en/services`, `/ar/services` | Services Directory | 12 `published` Company Profile services + 6 `pending_approval` broad category templates |
| `/en/services/[slug]` | Service Detail | Scope, execution steps, safety notes, FAQs, and pre-linked quote CTA |
| `/en/projects`, `/ar/projects` | Portfolio | Starts empty (`SEED_PROJECTS = []`); displays live projects published in PostgreSQL |
| `/en/projects/[slug]` | Project Case Study | Gallery, specifications, and before/after slider |
| `/en/industries`, `/ar/industries` | Target Sectors | 8 intended service sectors with market disclaimer |
| `/en/quality-safety`, `/ar/quality-safety` | Quality & HSE | Site inspection procedures, HSE standards, and certification placeholders |
| `/en/careers`, `/ar/careers` | Careers & CV Intake | Live vacancies from PostgreSQL + General CV form with binary CV upload |
| `/en/request-quote`, `/ar/request-quote` | Request a Quotation | Multi-service scope selector + chunked drawing/photo/document/video upload |
| `/en/quotation`, `/ar/quotation` | Legacy Alias | Redirects to `/${lang}/request-quote` (`noindex`) |
| `/en/contact`, `/ar/contact` | Contact Us | Doha office details, PostgreSQL-backed enquiry form, working hours & social links |
| `/en/legal/privacy`, `/en/legal/terms` | Legal Pages | Bilingual Privacy Policy & Terms of Use |
| `/admin-preview` | Admin Console | Protected CMS/CRM & Staff portal (`noindex, nofollow`, disallowed in `robots.txt`) |
| `/admin-preview/login` | Staff Sign-In | Google OAuth via Supabase + optional fallback credentials |
| `/sitemap.xml` | XML Sitemap | Dynamic (`force-dynamic`) from live PostgreSQL services & projects |
| `/robots.txt` | Crawler Policy | Generated via `src/app/robots.ts`, disallowing `/admin-preview` |

---

## Getting Started (Next.js App)

### Prerequisites

- **Node.js** `20.x` or `22.x`
- **npm** `10+`
- **SQL database**: Hostinger **MySQL / MariaDB** (`mysql://...` or `MYSQL_*` vars) **or** **PostgreSQL** (Supabase / Neon / RDS), plus a **Supabase** project with Google OAuth enabled

### Environment Variables

Copy [`.env.example`](.env.example) to `.env.local` and configure:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `DATABASE_URL` | Yes (or `MYSQL_*`) | SQL connection string: `mysql://user:pass@host:3306/db` (Hostinger MySQL/MariaDB) or `postgresql://...` (`POSTGRES_URL` and `DB_URL` also accepted). |
| `DB_CONNECTION` / `MYSQL_HOST` / `MYSQL_DATABASE` / `MYSQL_USER` / `MYSQL_PASSWORD` | Alternative to `DATABASE_URL` | Discrete Hostinger MySQL / MariaDB connection variables (`MYSQL_PORT` defaults to `3306`, `MYSQL_SSL=false`). |
| `SUPABASE_URL` | Yes | Supabase project URL (`https://<project-ref>.supabase.co`). |
| `SUPABASE_PUBLISHABLE_KEY` | Yes | Supabase publishable/anon key for Google OAuth flow. |
| `SUPABASE_SECRET_KEY` | Recommended | Supabase secret/service-role key for server-side token verification. |
| `ADMIN_GOOGLE_EMAILS` | Recommended | Comma-separated Google email addresses granted `admin` role on sign-in. |
| `SESSION_SECRET` | Yes | Random 32+ byte secret used to sign HTTP-only admin session cookies. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical base URL (no trailing slash). |

> [!CAUTION]
> Never commit `.env.local`, database passwords, or `SUPABASE_SECRET_KEY` / `SESSION_SECRET` values to Git.

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/en`) or visit:
- English Home: [http://localhost:3000/en](http://localhost:3000/en)
- Arabic Home (RTL): [http://localhost:3000/ar](http://localhost:3000/ar)
- Staff Sign-In / Admin Console: [http://localhost:3000/admin-preview](http://localhost:3000/admin-preview)

### Quality Checks & Production Build

```bash
# TypeScript type checking (tsc --noEmit)
npm run typecheck

# ESLint check
npm run lint

# Production build
npm run build

# Serve the production build locally
npm run start
```

---

## Deploying to Vercel or Hostinger (Next.js)

1. **Database Setup:**
   - **Hostinger MySQL / MariaDB:** Create a MySQL database in Hostinger hPanel and configure `DATABASE_URL=mysql://user:pass@host:3306/db` (or `MYSQL_HOST`, `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD`). Optionally import [`sql/schema.mysql.sql`](sql/schema.mysql.sql) in phpMyAdmin (the app also auto-creates tables on first request).
   - **PostgreSQL (Supabase / Neon / RDS):** Set `DATABASE_URL=postgresql://...` (or `POSTGRES_URL` / `DB_URL`). Optionally run [`supabase/schema.sql`](supabase/schema.sql).
2. **Import Repository (Vercel):** In Vercel, select **Add New Project** and import `https://github.com/Sabryilyas/shams-al-diyar-contracting-website` (`vercel.json` + `engines.node >= 20.0.0`).
3. **Environment Variables:** Add `DATABASE_URL` (or `MYSQL_*`), `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `ADMIN_GOOGLE_EMAILS`, and `SESSION_SECRET` in Vercel **Project Settings → Environment Variables** (or Hostinger Node.js environment settings).
4. **Supabase Redirect URL:** In Supabase Dashboard → **Authentication → URL Configuration → Redirect URLs**, add both `https://shams-al-diyar-contracting-website.vercel.app/auth/callback` (production) and `http://localhost:3000/auth/callback` (local development).
5. **Custom Domain (Optional):** Attach your domain in Vercel **Settings → Domains** and optionally set `NEXT_PUBLIC_SITE_URL`.

---

## Project Documentation

| Document | Purpose |
| :--- | :--- |
| [`docs/INTEGRATION_CHECKLIST.md`](docs/INTEGRATION_CHECKLIST.md) | Production SQL schema (MySQL & PostgreSQL), Supabase Google OAuth, chunked upload API, and RBAC reference. |
| [`docs/CONTENT_APPROVAL.md`](docs/CONTENT_APPROVAL.md) | Pre-launch review checklist of items awaiting Shams Al Diyar Contracting management and legal sign-off. |
| [`docs/ASSET_CREDITS.md`](docs/ASSET_CREDITS.md) | Verification report, dimensions, authenticity notes, and stock license credits for all 26 local images in `public/images/`. |
