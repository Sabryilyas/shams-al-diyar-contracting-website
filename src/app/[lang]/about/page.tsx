import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AboutView } from '@/components/about/AboutView';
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
    pathname: '/about',
    title: dict.nav.about,
    description: dict.about.hero.subtitle,
    ogImage: BRAND_ASSETS.aboutArchitecture,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return <AboutView locale={lang} />;
}
