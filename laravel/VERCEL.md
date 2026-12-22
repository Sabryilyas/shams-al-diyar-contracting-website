# Laravel on Vercel with SQL persistence

Import the GitHub repository and choose **Root Directory = laravel** and **Framework Preset = Other**. Do not use the root Next.js demo. Keep project build overrides disabled. The checked-in vercel.json copies an allowlist of public assets to dist and routes dynamic requests to api/index.php using the [community PHP runtime](https://github.com/vercel-community/php) vercel-php@0.9.0 (PHP 8.5). Vercel builds install the Composer dependencies using composer.lock. No Node frontend build or Vercel CLI is required.

## Provision before deployment

1. Create a persistent PostgreSQL database with TLS, separate credentials per environment and sufficient capacity for encrypted files. Use a pooled URL compatible with PDO. Never share the production database, application key or email configuration with untrusted previews.
2. Set environment variables in the Vercel project. Keep values in a secret manager. Do not commit them.

| Name | Value |
|---|---|
| APP_URL | Public HTTPS origin with no trailing slash |
| APP_KEY | Stable Laravel key generated once per environment with php artisan key:generate --show |
| DB_URL or DATABASE_URL | PostgreSQL URI with percent-encoded credentials, e.g. postgresql://USER:PASSWORD@HOST:5432/DB?sslmode=require |
| DB_CONNECTION | pgsql |
| DB_SSLMODE | require or a stricter provider-supported TLS mode |
| SUPABASE_URL | Project API URL, e.g. `https://<project-ref>.supabase.co` (auto-derived if `DB_URL`/`DATABASE_URL` uses `db.<project-ref>.supabase.co`) |
| SUPABASE_PUBLISHABLE_KEY | Supabase project publishable/anon key (keep in Vercel secret/env settings, never commit) |
| SUPABASE_SECRET_KEY | Supabase project secret/service-role key (server-side only, never commit) |
| ADMIN_GOOGLE_EMAILS | Comma-separated Google emails allowed to auto-provision as `admin`, e.g. `owner@example.org,ops@example.org` |
| CRON_SECRET | Independent random token of 32 or more characters |
| MAIL_MAILER | array to disable delivery, smtp for real email |
| MAIL_DESK, MAIL_FROM_ADDRESS | Verified recipients and sender for real email |
| MAIL_HOST, MAIL_PORT, MAIL_SCHEME, MAIL_USERNAME, MAIL_PASSWORD | SMTP provider settings when enabled |
| CLOSED_RETENTION_DAYS | Leave at 0 unless a deletion policy is approved |

3. **Configure Supabase Google OAuth (for "Continue with Google" on `/admin-preview/login`)**:
   - In **Supabase Dashboard → Authentication → Providers → Google**, enable the Google provider and enter your Google Cloud OAuth Client ID and Client Secret.
   - In **Supabase Dashboard → Authentication → URL Configuration → Redirect URLs**, add `https://<your-vercel-domain>/admin-preview/auth/callback` (and any preview or local `http://127.0.0.1:8000/admin-preview/auth/callback` URLs you use).
   - Staff authorization uses an explicit allowlist: either list admin emails in `ADMIN_GOOGLE_EMAILS` or provision specific roles (`admin`, `editor`, `hr_reviewer`) in the database with `php artisan staff:set user@example.org <role> --google`.

4. From a trusted PHP 8.5 CLI with PDO PostgreSQL, use the same environment's APP_KEY, APP_URL, DB_CONNECTION, DB_URL (or DATABASE_URL) and DB_SSLMODE as process variables. Set APP_ENV=production and APP_DEBUG=false. Run from the laravel directory. Confirm the target database and back it up before applying migrations.

```sh
composer install --no-dev --prefer-dist
php artisan migrate --force
php artisan staff:set admin@example.org admin
# Or for a Google OAuth-only staff account without setting a password:
php artisan staff:set admin@example.org admin --google
```

Replace the address with the actual staff email. The password is prompted privately. If the provided Windows PHP distribution has pdo_pgsql installed but disabled, use `php -d extension=pdo_pgsql artisan ...` for each CLI command. Never run key generation against an existing installation. Migrations seed the company data on an empty database. They do not copy an existing SQLite database to a different server. Existing business data needs a separate verified SQL transfer with its original key. No public migration endpoint is provided.

5. After deploying, set the canonical base URL in Admin → SEO and verify the English and Arabic pages, login/logout (email/password and Google OAuth), quotation upload and authorized download, CSRF rejection and mail. Check that /composer.json, /.env and /public/index.php cannot be downloaded. The main local test suite uses SQLite, not a hosted PostgreSQL instance.

## Runtime behavior

SQL holds content, private documents, encrypted form details, staff accounts, sessions, rate limits, cache and queued jobs. No Redis, S3 or external file service is needed. Temporary framework caches and validation files use disposable space in /tmp. The PHP entry point requires APP_KEY and either DB_URL or DATABASE_URL. Set a stable HTTPS domain for signed download URLs. Keep APP_KEY backed up separately from database backups.

The [Vercel function limits](https://vercel.com/docs/functions/limitations) apply per request and response. The browser sends and receives base64-encoded 2 MiB parts to support 5 MiB CVs and ten 10 MiB quotation files. Use the dashboard download buttons for large files. Direct multipart clients must stay below the runtime request limit. Budget extra SQL capacity for encryption, staging and backups. No malware scanning is bundled.

The application attempts up to two queued jobs after each serverless submission when real mail is configured. The daily Vercel cron calls /api/maintenance with a bearer token matching CRON_SECRET to purge expired upload parts, process a bounded retry batch and apply optional closed-record retention. If mail is disabled the jobs stay pending. Check the queue before enabling delivery. For higher volume use a more frequent authenticated schedule within the plan limits or a separate Laravel database queue worker. Monitor failed_jobs. Verify SMTP, TLS and DNS with the chosen provider before launch.
