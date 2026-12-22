import type { Locale } from '@/types';

export type AdminModuleId =
  | 'overview'
  | 'website-content'
  | 'services'
  | 'projects'
  | 'vacancies'
  | 'applications'
  | 'enquiries'
  | 'quotations'
  | 'testimonials'
  | 'languages'
  | 'contact'
  | 'social'
  | 'seo'
  | 'banners'
  | 'staff';

export interface AdminNavItem {
  id: AdminModuleId;
  label: string;
  group: 'dashboard' | 'cms' | 'inbox' | 'settings';
  description: string;
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    group: 'dashboard',
    description: 'Live PostgreSQL KPIs, quick actions, and system status',
  },
  {
    id: 'website-content',
    label: 'Website Content',
    group: 'cms',
    description: 'Homepage hero, about story, mission, and vision (EN & AR)',
  },
  {
    id: 'services',
    label: 'Services',
    group: 'cms',
    description: 'Manage 12 published services and 6 pending-approval templates',
  },
  {
    id: 'projects',
    label: 'Projects',
    group: 'cms',
    description: 'Portfolio items, sectors, galleries, and before/after comparisons',
  },
  {
    id: 'vacancies',
    label: 'Job Vacancies',
    group: 'cms',
    description: 'Open and closed career positions synced live with /careers',
  },
  {
    id: 'applications',
    label: 'Job Applications',
    group: 'inbox',
    description: 'Candidate submissions, uploaded CVs, and pipeline status',
  },
  {
    id: 'enquiries',
    label: 'Customer Enquiries',
    group: 'inbox',
    description: 'Contact page submissions and response tracking',
  },
  {
    id: 'quotations',
    label: 'Quotation Requests',
    group: 'inbox',
    description: 'Project quote submissions, reference codes, and attachments',
  },
  {
    id: 'testimonials',
    label: 'Testimonials',
    group: 'cms',
    description: 'Client endorsements (empty by default until management adds real ones)',
  },
  {
    id: 'languages',
    label: 'Language Management',
    group: 'settings',
    description: 'EN/AR preview switcher and bilingual completeness audit',
  },
  {
    id: 'contact',
    label: 'Contact Management',
    group: 'settings',
    description: 'Phone, WhatsApp, email, Doha address, and working hours',
  },
  {
    id: 'social',
    label: 'Social Media Settings',
    group: 'settings',
    description: 'Official LinkedIn, Instagram, Facebook, and X profile URLs',
  },
  {
    id: 'seo',
    label: 'SEO Settings',
    group: 'settings',
    description: 'Metadata templates, descriptions, canonical URL, and OG image',
  },
  {
    id: 'banners',
    label: 'Website Banners',
    group: 'cms',
    description: 'Announcement, hero highlight, careers, and quote banners',
  },
  {
    id: 'staff',
    label: 'Staff & Access',
    group: 'settings',
    description: 'Authorized Google accounts and administrator access roles',
  },
];

export const ADMIN_NAV_GROUPS: {
  key: AdminNavItem['group'];
  title: string;
}[] = [
  { key: 'dashboard', title: 'Control Center' },
  { key: 'cms', title: 'Content & Catalogue' },
  { key: 'inbox', title: 'Submissions & CRM' },
  { key: 'settings', title: 'Localization & Config' },
];

export const VERIFIED_IMAGE_PRESETS: { label: string; path: string }[] = [
  { label: 'Brand Logo', path: '/images/brand/shams-al-diyar-logo.jpeg' },
  { label: 'Doha Skyline Hero', path: '/images/hero/hero-doha-skyline.jpg' },
  { label: 'Construction Site Hero', path: '/images/hero/hero-construction-site.jpg' },
  { label: 'About Architecture', path: '/images/about/about-architecture.jpg' },
  { label: 'Quality Inspection', path: '/images/quality/quality-inspection.jpg' },
  { label: 'Building Construction', path: '/images/services/building-construction.jpg' },
  { label: 'Masonry & Plastering', path: '/images/services/masonry-plastering.jpg' },
  { label: 'Steel & Metal Works', path: '/images/services/steel-metal.jpg' },
  { label: 'Shuttering Carpentry', path: '/images/services/shuttering-carpentry.jpg' },
  { label: 'Car Parking Works', path: '/images/services/car-parking.jpg' },
  { label: 'Waterproofing', path: '/images/services/waterproofing.jpg' },
  { label: 'Building Maintenance', path: '/images/services/building-maintenance.jpg' },
  { label: 'Electrical Works', path: '/images/services/electrical-works.jpg' },
  { label: 'Plumbing Works', path: '/images/services/plumbing-works.jpg' },
  { label: 'Gypsum & Partitions', path: '/images/services/gypsum-partitions.jpg' },
  { label: 'Painting & Tiles', path: '/images/services/painting-tiles.jpg' },
  { label: 'Furniture Carpentry', path: '/images/services/furniture-carpentry.jpg' },
  { label: 'Residential Sector', path: '/images/industries/residential.jpg' },
  { label: 'Commercial Sector', path: '/images/industries/commercial.jpg' },
  { label: 'Industrial Sector', path: '/images/industries/industrial.jpg' },
];

export const SERVICE_ICON_OPTIONS = [
  'Building2',
  'BrickWall',
  'Hammer',
  'Ruler',
  'CarFront',
  'Droplets',
  'Wrench',
  'Zap',
  'Pipette',
  'Layers',
  'PaintRoller',
  'Armchair',
  'ClipboardCheck',
  'HardHat',
  'Compass',
  'Cpu',
  'ShieldCheck',
  'Sparkles',
] as const;

export const PROJECT_SECTOR_OPTIONS = [
  'Residential',
  'Commercial',
  'Industrial',
  'Renovation',
  'Hospitality',
  'Retail',
  'Warehouses',
  'Offices',
  'Education & Healthcare',
] as const;

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatAdminDate(iso: string): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function getPreviewUrl(locale: Locale, subpath = ''): string {
  const cleanSub = subpath.startsWith('/') ? subpath : subpath ? `/${subpath}` : '';
  return `/${locale}${cleanSub}`;
}
