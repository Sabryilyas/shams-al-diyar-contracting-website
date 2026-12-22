import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteShell } from '@/components/layout/SiteShell';
import { isValidLocale, SUPPORTED_LOCALES } from '@/i18n/use-dictionary';
import { DemoStoreProvider } from '@/lib/demo-store';
import { getPublicBootstrapDataSafe } from '@/lib/server/db';
import { buildPageMetadata } from '@/seo/metadata';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    return {};
  }
  return buildPageMetadata({
    locale: lang,
    pathname: '',
  });
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const initialPublicData = await getPublicBootstrapDataSafe();

  return (
    <div
      lang={lang}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={lang === 'ar' ? 'font-[family-name:var(--font-arabic)]' : undefined}
    >
      <DemoStoreProvider initialPublicData={initialPublicData}>
        <SiteShell locale={lang} initialPublicData={initialPublicData}>
          {children}
        </SiteShell>
      </DemoStoreProvider>
    </div>
  );
}
