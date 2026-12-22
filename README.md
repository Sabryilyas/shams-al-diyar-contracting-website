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
> **Use [`laravel/`](laravel/) for development and deployment.** The repository root contains the [original Next.js demo](#original-nextjs-demo), which stores data in the browser.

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

## Original Next.js demo

<details>
<summary>Legacy setup, routes and browser-only demo behavior</summary>

The following instructions apply only to the original Next.js demo in the repository root. Its browser-local data is separate from the Laravel database.

### Tech Stack

- **Framework:** Next.js `16.5.3` (App Router)
- **UI & Language:** React `19.3.1`, TypeScript `6.0.3`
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
│   └── INTEGRATION_CHECKLIST.md     # Production backend wiring guide for integration contracts
├── public/
│   └── images/
│       ├── brand/                   # Authentic client-supplied logo & business card
│       ├── hero/                    # Doha skyline & site engineering hero photography
│       ├── about/                   # Architectural corporate imagery
│       ├── quality/                 # Quality inspection & blueprint photography
│       ├── services/                # Photography for the 12 core Company Profile services
│       └── industries/              # Photography for the 8 target service sectors
├── src/
│   ├── app/
│   │   ├── [lang]/                  # Locale-prefixed routes ('en' | 'ar', RTL applied for 'ar')
│   │   │   ├── about/page.tsx
│   │   │   ├── careers/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── industries/page.tsx
│   │   │   ├── legal/
│   │   │   │   ├── privacy/page.tsx
│   │   │   │   └── terms/page.tsx
│   │   │   ├── projects/
│   │   │   │   ├── [slug]/page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── quality-safety/page.tsx
│   │   │   ├── quotation/page.tsx   # Redirects to /[lang]/request-quote (noindex)
│   │   │   ├── request-quote/page.tsx
│   │   │   ├── services/
│   │   │   │   ├── [slug]/page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── admin-preview/page.tsx   # 14-module Frontend Admin Demo Console (noindex)
│   │   ├── globals.css
│   │   ├── layout.tsx               # Root layout & DemoStoreProvider
│   │   ├── page.tsx                 # Redirects '/' -> '/en'
│   │   ├── robots.ts                # Generates /robots.txt (disallows /admin-preview)
│   │   └── sitemap.ts               # Generates /sitemap.xml for EN & AR routes
│   ├── components/
│   │   ├── about/                   # About page view
│   │   ├── admin/                   # AdminShell, AdminDashboard, and 14 module views
│   │   ├── careers/                 # CareersView & CareersApplicationForm
│   │   ├── contact/                 # ContactView & ContactForm
│   │   ├── home/                    # HomeView & 11 homepage sections
│   │   ├── industries/              # IndustriesView
│   │   ├── layout/                  # Header, Footer, MobileNav, SiteShell, LanguageSelector, Breadcrumbs, FloatingContactActions
│   │   ├── projects/                # ProjectsView, ProjectDetailView, ImageGallery, BeforeAfterSlider
│   │   ├── quality/                 # QualitySafetyView
│   │   ├── quotation/               # QuotationView & QuotationForm
│   │   ├── services/                # ServicesOverviewView & ServiceDetailView
│   │   └── shared/                  # PageHero, SectionHeading, CTASection, FileUploader, cards & icons
│   ├── data/
│   │   └── corporate-content.ts     # Approach steps, service FAQs/process, role categories, HSE pillars, cert placeholders
│   ├── i18n/
│   │   ├── dictionaries.ts          # Full EN and AR copy dictionaries
│   │   └── use-dictionary.ts        # Locale validation & localized helpers
│   ├── lib/
│   │   ├── constants.ts             # DEMO_MODE flag, COMPANY_FACTS, seed data, 12 published + 6 pending services
│   │   ├── demo-store.tsx           # React Context + sanitized browser localStorage state
│   │   └── integration-contracts.ts # Typed backend contracts & BACKEND_API_ROUTES map
│   ├── seo/
│   │   └── metadata.ts              # Bilingual metadata builder, hreflang alternates & Schema.org JSON-LD
│   ├── types/
│   │   └── index.ts                 # Domain models and backend integration interfaces
│   └── validation/
│       └── forms.ts                 # Zod schemas and CV / quotation file upload validators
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
| `/en`, `/ar` | Localized Home | Full RTL (`dir="rtl"`) and Arabic typography on `/ar/*` |
| `/en/about`, `/ar/about` | Company Overview | Sri Lanka 2004 roots, Qatar 2026 establishment, Mission & Vision, Leadership, License placeholders |
| `/en/services`, `/ar/services` | Services Directory | 12 `published` Company Profile services + 6 `pending_approval` broad category templates |
| `/en/services/[slug]` | Service Detail | Scope, execution steps, safety notes, FAQs, and pre-linked quote CTA |
| `/en/projects`, `/ar/projects` | Portfolio | Starts empty (`SEED_PROJECTS = []`) per no-fabrication policy; supports live items added in `/admin-preview` |
| `/en/projects/[slug]` | Project Case Study | Gallery, specifications, and before/after slider |
| `/en/industries`, `/ar/industries` | Target Sectors | 8 intended service sectors with market disclaimer |
| `/en/quality-safety`, `/ar/quality-safety` | Quality & HSE | Site inspection procedures, HSE standards, and certification placeholders |
| `/en/careers`, `/ar/careers` | Careers & CV Intake | Shows `NO CURRENT VACANCIES` by default (`SEED_VACANCIES = []`) + General CV form |
| `/en/request-quote`, `/ar/request-quote` | Request a Quotation | Multi-service scope selector + drawing/photo/document/video metadata uploader |
| `/en/quotation`, `/ar/quotation` | Legacy Alias | Redirects to `/${lang}/request-quote` (`noindex`) |
| `/en/contact`, `/ar/contact` | Contact Us | Doha office details, enquiry form, working hours & social placeholders |
| `/en/legal/privacy`, `/en/legal/terms` | Legal Templates | Bilingual Privacy Policy & Terms of Use marked pending management/legal review (also under `/ar/legal/*`) |
| `/admin-preview` | Admin Demo Console | 14 CMS/CRM preview modules (`noindex, nofollow`, disallowed in `robots.txt`) |
| `/sitemap.xml` | XML Sitemap | Generated via `src/app/sitemap.ts` for `/en/*`, `/ar/*`, and all service slugs |
| `/robots.txt` | Crawler Policy | Generated via `src/app/robots.ts`, disallowing `/admin-preview` |

---

## Getting Started

### Prerequisites

- **Node.js** `20.x` or `22.x` (tested on Node `v22.20.0`)
- **npm** `10+`

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (automatically redirects to `/en`) or visit:
- English Home: [http://localhost:3000/en](http://localhost:3000/en)
- Arabic Home (RTL): [http://localhost:3000/ar](http://localhost:3000/ar)
- Admin Dashboard Preview: [http://localhost:3000/admin-preview](http://localhost:3000/admin-preview)

Press `Ctrl+C` in the terminal to stop the development server.
### Quality Checks & Production Build

Run the exact scripts defined in `package.json`:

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

## Deploying to Vercel

This repository is pre-configured for zero-config Vercel deployment (`vercel.json` + `engines.node >= 20.0.0` in `package.json`):

1. **Import Repository:** In Vercel, select **Add New Project** and import `https://github.com/Sabryilyas/shams-al-diyar-contracting-website`.
2. **Framework Preset:** Next.js is automatically detected (`framework: "nextjs"`, default `npm run build` and `.next` output).
3. **Environment Variables (Optional):** `NEXT_PUBLIC_SITE_URL` (see [`.env.example`](.env.example)) is optional. When omitted, `getSiteBaseUrl()` automatically resolves `NEXT_PUBLIC_SITE_URL` → `https://$VERCEL_PROJECT_PRODUCTION_URL` → `https://$VERCEL_URL` → `DEFAULT_SEO_SETTINGS.canonicalBaseUrl` so Preview and Production deployments generate valid `metadataBase`, OpenGraph, `/sitemap.xml`, and `/robots.txt` URLs immediately, even before a custom domain is attached.
4. **Custom Domain:** Once your official domain (e.g. `https://shamsaldiyar.qa`) is connected in Vercel **Settings → Domains**, optionally set `NEXT_PUBLIC_SITE_URL` to match it and redeploy.

---

## Demo Mode Behavior (`DEMO_MODE = true`)

The application currently runs with `export const DEMO_MODE = true;` in `src/lib/constants.ts`:

- **No Backend / Email / DB Persistence:** Submitting the **Request a Quote**, **Careers Application**, or **Contact** forms does **not** send emails, write to a remote database, or upload files to a server.
- **Sanitized Browser Storage:** `DemoStoreProvider` (`src/lib/demo-store.tsx`) persists demonstration state locally in `window.localStorage` under the key `shams_al_diyar_demo_store_v1`.
- **PII & CV Protection:** `sanitizeStateForStorage()` masks emails, phone/WhatsApp numbers, and applicant names (e.g. `FirstName (Demo)`, `isDemoRedacted: true`) before writing to `localStorage`. Raw CV binaries (`.pdf`, `.doc`, `.docx`) and quotation attachments are **never** written to `localStorage` or transmitted externally—only safe file metadata (file name, MIME type, size, category) is retained for preview in `/admin-preview`.
- **Admin Preview Notice:** `/admin-preview` displays a persistent top banner: `"DEMO MODE — DATA IS STORED LOCALLY IN THIS BROWSER."` and provides a **Reset Demo Data** action to restore seed defaults.

---

## Project Documentation

| Document | Purpose |
| :--- | :--- |
| [`docs/INTEGRATION_CHECKLIST.md`](docs/INTEGRATION_CHECKLIST.md) | Step-by-step engineering guide to implement `src/lib/integration-contracts.ts` for production auth, PostgreSQL/Prisma, S3/R2 file storage, transactional email, RBAC, and environment variables. |
| [`docs/CONTENT_APPROVAL.md`](docs/CONTENT_APPROVAL.md) | Comprehensive pre-launch review checklist of every item awaiting Shams Al Diyar Contracting management and legal sign-off. |
| [`docs/ASSET_CREDITS.md`](docs/ASSET_CREDITS.md) | Verification report, dimensions, authenticity notes, and stock license credits for all 26 local images in `public/images/`. |

</details>
