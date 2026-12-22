-- Shams Al Diyar Contracting — PostgreSQL Schema
-- Safe to run multiple times (idempotent).

CREATE TABLE IF NOT EXISTS cms_singletons (
  key TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cms_items (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  slug TEXT,
  data JSONB NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS cms_items_kind_slug_uidx
  ON cms_items (kind, slug)
  WHERE slug IS NOT NULL;

CREATE INDEX IF NOT EXISTS cms_items_kind_sort_idx
  ON cms_items (kind, sort_order, updated_at DESC);

CREATE TABLE IF NOT EXISTS admin_staff (
  email TEXT PRIMARY KEY,
  name TEXT,
  role TEXT NOT NULL DEFAULT 'admin',
  avatar_url TEXT,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS attachments (
  id TEXT PRIMARY KEY,
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INT NOT NULL,
  content BYTEA NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS upload_chunks (
  upload_id TEXT NOT NULL,
  chunk_index INT NOT NULL,
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  total_chunks INT NOT NULL,
  data BYTEA NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (upload_id, chunk_index)
);

CREATE TABLE IF NOT EXISTS job_applications (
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
);

CREATE INDEX IF NOT EXISTS job_applications_submitted_at_idx
  ON job_applications (submitted_at DESC);

CREATE TABLE IF NOT EXISTS quotation_requests (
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
);

CREATE INDEX IF NOT EXISTS quotation_requests_submitted_at_idx
  ON quotation_requests (submitted_at DESC);

CREATE TABLE IF NOT EXISTS contact_enquiries (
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
);

CREATE INDEX IF NOT EXISTS contact_enquiries_submitted_at_idx
  ON contact_enquiries (submitted_at DESC);
