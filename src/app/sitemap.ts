import type { MetadataRoute } from 'next';
import { SUPPORTED_LOCALES } from '@/i18n/use-dictionary';
import { DEFAULT_SEO_SETTINGS, SEED_SERVICES } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = DEFAULT_SEO_SETTINGS.canonicalBaseUrl.replace(/\/+$/, '');
  const lastModified = new Date('2026-02-15T09:00:00.000Z');

  const staticSubPaths = [
    '',
    '/about',
    '/services',
    '/projects',
    '/industries',
    '/quality-safety',
    '/careers',
    '/request-quote',
    '/contact',
    '/legal/privacy',
    '/legal/terms',
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of SUPPORTED_LOCALES) {
    for (const subPath of staticSubPaths) {
      entries.push({
        url: `${baseUrl}/${locale}${subPath}`,
        lastModified,
        changeFrequency: subPath === '' ? 'weekly' : 'monthly',
        priority: subPath === '' ? 1.0 : subPath === '/services' || subPath === '/request-quote' ? 0.9 : 0.7,
      });
    }

    for (const service of SEED_SERVICES) {
      entries.push({
        url: `${baseUrl}/${locale}/services/${service.slug}`,
        lastModified: new Date(service.updatedAt),
        changeFrequency: 'monthly',
        priority: service.status === 'published' ? 0.85 : 0.5,
      });
    }
  }

  return entries;
}
