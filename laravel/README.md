# Shams Al Diyar Contracting · Laravel application

For Vercel, follow [the PostgreSQL setup guide](VERCEL.md). The steps below target local development.

The Laravel 13 application lives in this directory. The parent project's original Next.js site remains available for comparison. Serve only this application's `public/` directory. No Node runtime, Vite, npm install or JavaScript framework is required. Blade templates use local CSS, images, fonts, inline icons and vanilla JavaScript.

## Local setup

Tested with PHP 8.5.14 and Composer 2.11.4 on Windows. Enable PDO SQLite, SQLite3, fileinfo, mbstring, OpenSSL, XML, cURL and Zip. Use a PHP CLI with proc_open enabled for the integration suite. The official Laravel skeleton and its locked runtime dependencies come from Composer's Packagist distribution. No separate SQL server is needed.

From this directory on a fresh checkout only, run these PowerShell commands.

```powershell
composer install --no-dev --prefer-dist
if (!(Test-Path .env)) { Copy-Item .env.example .env }
if (!(Test-Path database/database.sqlite)) { New-Item -ItemType File database/database.sqlite }
php artisan key:generate
php artisan migrate
```

Generate the key **only once** for a new installation. The current local installation already has its own key and migrated SQLite file. Back up the key separately. Replacing it without a rotation plan makes encrypted submissions and documents unreadable.

Run these commands from the Laravel folder, substituting a real staff email. Passwords are requested interactively and must have 14–72 bytes. There is no default user or public registration.

```powershell
php artisan staff:set admin@example.org admin
composer dev
```

Open [English](http://127.0.0.1:8000/en), [Arabic](http://127.0.0.1:8000/ar) or [admin](http://127.0.0.1:8000/admin-preview). The dev command runs PHP on loopback with a 120-second request timeout, 10 MB upload limit, 110 MB request limit and 256 MB memory limit. Stop with Ctrl+C. If the existing preview already occupies port 8000, use it directly. The site uses normal HTTP redirects and same-origin cookie sessions. Avoid switching between localhost and 127.0.0.1 during a session.

## Storage and access

SQLite suits this local, single-server site and uses PHP's installed PDO driver. The migrations initialize settings, SEO, 18 service records (12 published, six explicitly labeled pending), industries and the original banner from `database/site.json`. Projects, vacancies, testimonials and inboxes begin empty. Browser demo submissions are never imported. Service-specific process, safety and FAQ text lives in `database/details.json`. The admin editor accepts existing image paths under `/images/` and one list item per line.

- **admin** can access all 14 sections, including private inboxes, SEO and destructive CMS deletes.
- **editor** manages bilingual content, services, projects, vacancies, testimonials, banners and language defaults. No private submissions, global contact or SEO edits, or deletes.
- **hr_reviewer** manages vacancies and reviews applications including private CVs. No access to enquiries or quotations.
- `php artisan staff:set email@example.org editor` provisions or resets a staff account and revokes its previous database sessions. Add `--google` to provision a Google OAuth-only staff account without setting a password (`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `ADMIN_GOOGLE_EMAILS`). Use the role `disabled` to revoke access. Account administration requires trusted CLI access.

The `web` middleware protects all writes with CSRF validation. Login and submission throttles have separate IP budgets. Routes are in `routes/site.php`. Use `php artisan route:list --except-vendor` for the route table. For HTTP clients send the session cookie, CSRF token, and `Accept: application/json`. The public multipart POST endpoints are `/api/submissions/contact`, `/api/submissions/applications` and `/api/submissions/quotations`. Forms send locale, consent and optional files under `files[]`. Successful submissions return a server-generated reference. Authenticated GET and PATCH support inbox review and status updates. CMS writes at `/api/cms/{module}/{id?}` validate the editor field list and revision. A 409 means reload and reconcile a concurrent edit. Settings are split across contact, social, languages and website-content. The dashboard reads fresh state on load. Refresh for new submissions.

The database stores encrypted form payloads, filenames and file bytes. The browser sends session-bound 2 MiB chunks to `/api/document-parts`, then submits the file manifest with the form. SQL stores the encrypted chunks in `document_parts`. Unclaimed parts expire after 30 minutes. Uploaded documents are checked for size, extension, signature and SHA-256 integrity. A CV can be PDF, DOC or DOCX up to 5 MB. Quotes accept up to ten 10 MB attachments including PDF, Office documents, CAD, JPEG, PNG, WebP and supported video formats. Signed download links expire after five minutes and require a permitted session. Refresh the inbox for new links. The SQL migration copies any existing private documents without deleting the old copies.

## Mail and operations

The default `MAIL_MAILER=array` keeps mail in memory. No external email is sent during setup or tests. The database queue stores submission IDs. Each contact enquiry queues a desk alert. Quotes and applications also queue bilingual acknowledgments in the submitted locale. No raw files are emailed.

Before delivery, set `APP_URL`, `MAIL_DESK`, `MAIL_FROM_ADDRESS`, `MAIL_MAILER=smtp`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_SCHEME`, `MAIL_USERNAME` and `MAIL_PASSWORD` in the ignored environment. Use a verified sender, authenticated TLS and SPF/DKIM/DMARC. Review any local pending jobs before enabling a real transport. Run `php artisan queue:work database --timeout=60` under supervision, monitor `php artisan queue:failed` and restart workers when configuration changes. Keep the database queue on the same connection as submissions. Missing desk configuration causes alert jobs to retry and eventually fail. No worker was started for the local preview.

Retention is off until an approved positive `CLOSED_RETENTION_DAYS` is configured. Preview eligible archived or closed records with `php artisan submissions:prune`. The `--apply` flag permanently removes eligible rows and documents. The daily scheduled task only registers with retention enabled. Run Laravel's scheduler every minute if using it. Back up SQL and the encryption key separately and test restoration.

Before public use, configure HTTPS, `APP_ENV=production`, `APP_DEBUG=false`, `SESSION_SECURE_COOKIE=true`, correct proxy handling, upload/request limits, worker supervision and persistent private storage. Expose only `public/`. File signature checks do not scan for malware. Add a scanning service and stronger spam controls if accepting untrusted public uploads. The contact map uses Google Maps. Review privacy, retention, legal text and content approvals. For multiple servers plan a shared SQL service and private storage migration. No S3 or external database is configured here.

## Verification and remaining differences

Run `php tests/local.php` or `composer test` with uncached configuration. This uses a temporary SQLite file, generated key, loopback PHP server and in-memory mail. It checks bilingual pages and assets, service detail URLs, redirects, CSRF, upload rejection, submission persistence, notifications, authentication, role restrictions, download signatures, CMS changes, conflicts and retention. It requires no PHPUnit download.

The original visual assets and public page markup are reused. Login, saved-state messaging and private inbox controls reflect real persistence. The dashboard retains its original shell and navigation with shared Blade editors in place of bespoke React panels. Some previews, sorting, confirmations and validation presentation differ. No demo reset action is available. Image selection uses local paths. Full pixel parity across devices, all upload formats, real SMTP delivery and load testing have not been verified. Keep the original source until acceptance.
