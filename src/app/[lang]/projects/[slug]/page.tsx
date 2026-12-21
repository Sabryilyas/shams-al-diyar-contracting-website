import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetailView } from '@/components/projects/ProjectDetailView';
import { getDictionary, getLocalizedText, isValidLocale } from '@/i18n/use-dictionary';
import { BRAND_ASSETS, SEED_PROJECTS } from '@/lib/constants';
import { buildPageMetadata } from '@/seo/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};

  const dict = getDictionary(lang);
  const project = SEED_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return buildPageMetadata({
      locale: lang,
      pathname: `/projects/${slug}`,
      title: dict.nav.projects,
      description: dict.projects.hero.subtitle,
      ogImage: BRAND_ASSETS.heroConstructionSite,
    });
  }

  return buildPageMetadata({
    locale: lang,
    pathname: `/projects/${slug}`,
    title: getLocalizedText(project.title, lang),
    description: getLocalizedText(project.summary, lang),
    ogImage: project.image,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return <ProjectDetailView locale={lang} slug={slug} />;
}
