import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CareersView } from '@/components/careers/CareersView';
import { getDictionary, isValidLocale } from '@/i18n/use-dictionary';
import { buildPageMetadata } from '@/seo/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    return {};
  }
  const dict = getDictionary(lang);
  return buildPageMetadata({
    locale: lang,
    pathname: '/careers',
    title: dict.nav.careers,
    description: dict.careers.hero.subtitle,
  });
}

export default async function CareersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return <CareersView locale={lang} />;
}
