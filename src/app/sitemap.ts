import type { MetadataRoute } from 'next';
import { SUPPORTED_LOCALES } from '@/i18n/use-dictionary';
import { getSiteBaseUrl } from '@/lib/constants';
import { getPublicBootstrapDataSafe } from '@/lib/server/db';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteBaseUrl();
  const data = await getPublicBootstrapDataSafe();
  const lastModified = new Date();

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
        priority:
          subPath === '' ? 1.0 : subPath === '/services' || subPath === '/request-quote' ? 0.9 : 0.7,
      });
    }

    for (const service of data.services) {
      const updated = service.updatedAt ? new Date(service.updatedAt) : lastModified;
      entries.push({
        url: `${baseUrl}/${locale}/services/${service.slug}`,
        lastModified: Number.isNaN(updated.getTime()) ? lastModified : updated,
        changeFrequency: 'monthly',
        priority: service.status === 'published' ? 0.85 : 0.5,
      });
    }

    for (const project of data.projects) {
      entries.push({
        url: `${baseUrl}/${locale}/projects/${project.slug}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: project.featured ? 0.85 : 0.75,
      });
    }
  }

  return entries;
}
