import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetailView } from '@/components/services/ServiceDetailView';
import { getDictionary, getLocalizedText, isValidLocale } from '@/i18n/use-dictionary';
import { BRAND_ASSETS, SEED_SERVICES } from '@/lib/constants';
import { buildPageMetadata } from '@/seo/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};

  const dict = getDictionary(lang);
  const service = SEED_SERVICES.find((item) => item.slug === slug);

  if (!service) {
    return buildPageMetadata({
      locale: lang,
      pathname: `/services/${slug}`,
      title: dict.nav.services,
      description: dict.services.hero.subtitle,
      ogImage: BRAND_ASSETS.heroConstructionSite,
    });
  }

  return buildPageMetadata({
    locale: lang,
    pathname: `/services/${slug}`,
    title: getLocalizedText(service.title, lang),
    description: getLocalizedText(service.shortDescription, lang),
    ogImage: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return <ServiceDetailView locale={lang} slug={slug} />;
}
