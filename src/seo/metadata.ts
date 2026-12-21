import type { Metadata } from 'next';
import {
  BRAND_ASSETS,
  COMPANY_FACTS,
  DEFAULT_SEO_SETTINGS,
} from '@/lib/constants';
import type { Locale } from '@/types';

export interface BuildPageMetadataParams {
  locale: Locale;
  /**
   * Locale-agnostic route path, e.g. '' or '/' for home, '/about', '/services/waterproofing'.
   */
  pathname?: string;
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
}

function normalizeSubPath(pathname = ''): string {
  const trimmed = pathname.trim();
  if (!trimmed || trimmed === '/') return '';

  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const withoutLocalePrefix = withLeadingSlash.replace(/^\/(en|ar)(?=\/|$)/, '');
  const clean = withoutLocalePrefix.replace(/\/+$/, '');
  return clean === '/' ? '' : clean;
}

export function buildPageMetadata({
  locale,
  pathname = '',
  title,
  description,
  keywords,
  ogImage,
  noIndex = false,
}: BuildPageMetadataParams): Metadata {
  const baseUrl = DEFAULT_SEO_SETTINGS.canonicalBaseUrl.replace(/\/+$/, '');
  const subPath = normalizeSubPath(pathname);

  const enUrl = `${baseUrl}/en${subPath}`;
  const arUrl = `${baseUrl}/ar${subPath}`;
  const canonicalUrl = locale === 'ar' ? arUrl : enUrl;

  const siteName = locale === 'ar' ? COMPANY_FACTS.nameAr : COMPANY_FACTS.nameEn;
  const resolvedTitle = title || DEFAULT_SEO_SETTINGS.defaultTitle[locale];
  const resolvedDescription =
    description || DEFAULT_SEO_SETTINGS.defaultDescription[locale];
  const resolvedKeywords =
    keywords && keywords.length > 0
      ? keywords
      : DEFAULT_SEO_SETTINGS.keywords[locale];

  const imagePath = ogImage || DEFAULT_SEO_SETTINGS.ogImage || BRAND_ASSETS.logo;
  const absoluteOgImage = imagePath.startsWith('http')
    ? imagePath
    : `${baseUrl}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;

  return {
    metadataBase: new URL(baseUrl),
    title: title ? `${title} | ${siteName}` : resolvedTitle,
    description: resolvedDescription,
    keywords: resolvedKeywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        ar: arUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'ar' ? 'ar_QA' : 'en_QA',
      alternateLocale: locale === 'ar' ? ['en_QA'] : ['ar_QA'],
      url: canonicalUrl,
      siteName,
      title: title ? `${title} | ${siteName}` : resolvedTitle,
      description: resolvedDescription,
      images: [
        {
          url: absoluteOgImage,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: title ? `${title} | ${siteName}` : resolvedTitle,
      description: resolvedDescription,
      images: [absoluteOgImage],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },
  };
}

/**
 * Generates Schema.org Organization + GeneralContractor JSON-LD strictly from
 * verified company facts (no fabricated ratings, CR numbers, hours, or GPS).
 */
export function buildOrganizationJsonLd(locale: Locale) {
  const baseUrl = DEFAULT_SEO_SETTINGS.canonicalBaseUrl.replace(/\/+$/, '');
  const isAr = locale === 'ar';

  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'GeneralContractor'],
    name: isAr ? COMPANY_FACTS.nameAr : COMPANY_FACTS.nameEn,
    alternateName: isAr ? COMPANY_FACTS.nameEn : COMPANY_FACTS.nameAr,
    slogan: isAr ? COMPANY_FACTS.sloganAr : COMPANY_FACTS.sloganEn,
    description: DEFAULT_SEO_SETTINGS.defaultDescription[locale],
    url: `${baseUrl}/${locale}`,
    logo: `${baseUrl}${BRAND_ASSETS.logo}`,
    image: `${baseUrl}${BRAND_ASSETS.logo}`,
    foundingDate: String(COMPANY_FACTS.qatarEstablishedYear),
    founder: {
      '@type': 'Person',
      name: COMPANY_FACTS.ownerName,
      jobTitle: isAr ? COMPANY_FACTS.ownerTitleAr : COMPANY_FACTS.ownerTitleEn,
    },
    telephone: COMPANY_FACTS.phoneDisplay,
    email: COMPANY_FACTS.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: isAr ? COMPANY_FACTS.addressAr : COMPANY_FACTS.addressEn,
      addressLocality: isAr ? 'الدوحة' : 'Doha',
      addressCountry: 'QA',
    },
    areaServed: {
      '@type': 'City',
      name: isAr ? 'الدوحة، قطر' : 'Doha, Qatar',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: COMPANY_FACTS.phoneDisplay,
        email: COMPANY_FACTS.email,
        contactType: 'customer service',
        availableLanguage: ['English', 'Arabic'],
        areaServed: 'QA',
      },
    ],
  };
}

export const buildLocalBusinessJsonLd = buildOrganizationJsonLd;
