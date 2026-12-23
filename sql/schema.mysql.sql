-- Shams Al Diyar Contracting - MySQL / MariaDB schema
-- Import in Hostinger hPanel -> Databases -> phpMyAdmin -> Import (or `mysql -u USER -p DB < sql/schema.mysql.sql`).
-- Requires MySQL 5.7+ / MariaDB 10.3+ (InnoDB, utf8mb4). Safe to run multiple times (idempotent).
--
-- JSON documents are stored as LONGTEXT (the app serialises / parses them) and binary files as LONGBLOB.
-- Baseline CMS content (site settings, SEO, services, industries, banners) is seeded automatically by
-- the app on the first request when `cms_singletons` is empty, so no INSERT statements are needed here.
-- Tables are also created automatically by the app (ensureDbSchema) if you skip this import.

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS cms_singletons (
  `key` VARCHAR(191) NOT NULL PRIMARY KEY,
  data LONGTEXT NOT NULL,
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS cms_items (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  kind VARCHAR(64) NOT NULL,
  slug VARCHAR(191) NULL,
  data LONGTEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY cms_items_kind_slug_uidx (kind, slug),
  KEY cms_items_kind_sort_idx (kind, sort_order, updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS admin_staff (
  email VARCHAR(191) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NULL,
  role VARCHAR(32) NOT NULL DEFAULT 'admin',
  avatar_url TEXT NULL,
  last_login_at DATETIME(3) NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS attachments (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  file_name VARCHAR(512) NOT NULL,
  mime_type VARCHAR(255) NOT NULL,
  size_bytes INT NOT NULL,
  content LONGBLOB NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS upload_chunks (
  upload_id VARCHAR(191) NOT NULL,
  chunk_index INT NOT NULL,
  file_name VARCHAR(512) NOT NULL,
  mime_type VARCHAR(255) NOT NULL,
  total_chunks INT NOT NULL,
  data LONGBLOB NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (upload_id, chunk_index)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS job_applications (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS quotation_requests (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS contact_enquiries (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
