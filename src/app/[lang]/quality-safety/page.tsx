import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { QualitySafetyView } from '@/components/quality/QualitySafetyView';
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
    pathname: '/quality-safety',
    title: dict.nav.qualitySafety,
    description: dict.qualitySafety.hero.subtitle,
    ogImage: BRAND_ASSETS.qualityInspection,
  });
}

export default async function QualitySafetyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return <QualitySafetyView locale={lang} />;
}
