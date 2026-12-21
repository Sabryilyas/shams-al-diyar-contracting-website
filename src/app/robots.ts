import type { MetadataRoute } from 'next';
import { DEFAULT_SEO_SETTINGS } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = DEFAULT_SEO_SETTINGS.canonicalBaseUrl.replace(/\/+$/, '');

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin-preview'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
