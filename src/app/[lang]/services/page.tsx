import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicesOverviewView } from '@/components/services/ServicesOverviewView';
import { getDictionary, isValidLocale } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { buildPageMetadata } from '@/seo/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};

  const dict = getDictionary(lang);
  return buildPageMetadata({
    locale: lang,
    pathname: '/services',
    title: dict.nav.services,
    description: dict.services.hero.subtitle,
    ogImage: BRAND_ASSETS.heroConstructionSite,
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return <ServicesOverviewView locale={lang} />;
}
