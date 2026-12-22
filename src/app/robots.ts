import type { MetadataRoute } from 'next';
import { getSiteBaseUrl } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteBaseUrl();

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
