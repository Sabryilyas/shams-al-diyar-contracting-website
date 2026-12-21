import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { QuotationView } from '@/components/quotation/QuotationView';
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
    pathname: '/request-quote',
    title: dict.nav.requestQuote,
    description: dict.quotation.hero.subtitle,
  });
}

export default async function RequestQuotePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return <QuotationView locale={lang} />;
}
