import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IndustriesView } from '@/components/industries/IndustriesView';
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
    pathname: '/industries',
    title: dict.nav.industries,
    description: dict.industries.hero.subtitle,
    ogImage: BRAND_ASSETS.heroDohaSkyline,
  });
}

export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return <IndustriesView locale={lang} />;
}
