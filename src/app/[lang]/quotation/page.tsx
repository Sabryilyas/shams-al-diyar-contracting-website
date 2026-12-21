import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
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
    noIndex: true,
  });
}

export default async function QuotationRedirectPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }
  redirect(`/${lang}/request-quote`);
}
