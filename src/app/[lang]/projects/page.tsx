import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectsView } from '@/components/projects/ProjectsView';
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
    pathname: '/projects',
    title: dict.nav.projects,
    description: dict.projects.hero.subtitle,
    ogImage: BRAND_ASSETS.heroConstructionSite,
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return <ProjectsView locale={lang} />;
}
