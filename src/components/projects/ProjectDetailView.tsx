'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  FolderKanban,
  MapPin,
  User,
} from 'lucide-react';
import { BeforeAfterSlider } from '@/components/projects/BeforeAfterSlider';
import { ImageGallery } from '@/components/projects/ImageGallery';
import { CTASection } from '@/components/shared/CTASection';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { getDictionary, getLocalizedList, getLocalizedText } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale, ProjectItem } from '@/types';

export interface ProjectDetailViewProps {
  locale: Locale;
  slug: string;
}

export function ProjectDetailView({ locale, slug }: ProjectDetailViewProps) {
  const dict = getDictionary(locale);
  const { state, isHydrated } = useDemoStore();

  const project: ProjectItem | undefined = useMemo(
    () => state.projects.find((item) => item.slug === slug),
    [state.projects, slug]
  );

  const galleryImages = useMemo(() => {
    if (!project) return [];
    const list = [project.image, ...(project.gallery ?? [])].filter(Boolean);
    return Array.from(new Set(list));
  }, [project]);

  if (!project) {
    return (
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="border border-[#DCE2E8] bg-[#F4F5F6] p-10">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center border border-[#C49A35] bg-white">
              <FolderKanban aria-hidden="true" className="h-7 w-7 text-[#C49A35]" />
            </div>
            <h1 className="text-2xl font-bold text-[#082840]">
              {isHydrated ? dict.projects.emptyState.title : dict.common.submitting}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#485563]">
              {dict.projects.emptyState.description}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href={`/${locale}/projects`}
                className="inline-flex items-center gap-2 bg-[#082840] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
              >
                <ArrowLeft aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
                <span>{dict.common.backToProjects}</span>
              </Link>
              <Link
                href={`/${locale}/request-quote`}
                className="inline-flex items-center gap-2 border border-[#082840] bg-white px-5 py-3 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white"
              >
                <span>{dict.common.requestQuote}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const title = getLocalizedText(project.title, locale);
  const category = getLocalizedText(project.category, locale);
  const location = getLocalizedText(project.location, locale);
  const summary = getLocalizedText(project.summary, locale);
  const scope = getLocalizedList(project.scope, locale);
  const statusLabel = dict.projects.detail.statusLabels[project.status] ?? project.status;

  const metadataCards = [
    {
      icon: MapPin,
      label: dict.projects.detail.locationLabel,
      value: location,
    },
    {
      icon: Building2,
      label: dict.projects.detail.sectorLabel,
      value: project.sector || category,
    },
    {
      icon: Check,
      label: dict.projects.detail.statusLabel,
      value: statusLabel,
    },
    ...(project.year
      ? [
          {
            icon: Calendar,
            label: dict.projects.detail.yearLabel,
            value: project.year,
          },
        ]
      : []),
    ...(project.clientName
      ? [
          {
            icon: User,
            label: dict.projects.detail.clientLabel,
            value: project.clientName,
          },
        ]
      : []),
    ...(project.startDate
      ? [
          {
            icon: Calendar,
            label: dict.projects.detail.startDateLabel,
            value: project.startDate,
          },
        ]
      : []),
    ...(project.completionDate
      ? [
          {
            icon: Calendar,
            label: dict.projects.detail.completionDateLabel,
            value: project.completionDate,
          },
        ]
      : []),
  ];

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={category}
        title={title}
        subtitle={summary}
        backgroundImage={project.image}
        badge={statusLabel}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.breadcrumbs.projects, href: `/${locale}/projects` },
          { label: title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/${locale}/request-quote`}
            className="inline-flex items-center gap-2 bg-[#C49A35] px-6 py-3 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]"
          >
            <span>{dict.projects.detail.enquiryCta}</span>
            <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
          </Link>
          <Link
            href={`/${locale}/projects`}
            className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C49A35] hover:text-[#C49A35]"
          >
            <ArrowLeft aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
            <span>{dict.common.backToProjects}</span>
          </Link>
        </div>
      </PageHero>

      {/* Metadata Strip & Summary / Scope */}
      <section className="border-b border-[#DCE2E8] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metadataCards.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="border border-[#DCE2E8] bg-[#F4F5F6] p-4"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#485563]">
                    <Icon aria-hidden="true" className="h-3.5 w-3.5 text-[#C49A35]" />
                    <span>{item.label}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#082840]">{item.value}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={category}
                title={dict.projects.detail.summaryLabel}
              />
              <p className="mt-4 text-base leading-relaxed text-[#485563] sm:text-lg">
                {summary}
              </p>
            </div>

            {scope.length > 0 ? (
              <div className="lg:col-span-5">
                <div className="border border-[#DCE2E8] border-t-4 border-t-[#C49A35] bg-[#F4F5F6] p-6">
                  <h2 className="text-lg font-bold text-[#082840]">
                    {dict.projects.detail.scopeLabel}
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#082840]">
                    {scope.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Before / After Slider (when both images exist) */}
      {project.beforeImage && project.afterImage ? (
        <section className="border-b border-[#DCE2E8] bg-[#F4F5F6] py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={title}
              title={dict.projects.detail.beforeAfterLabel}
            />
            <div className="mt-8">
              <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
                beforeLabel={dict.projects.detail.beforeLabel}
                afterLabel={dict.projects.detail.afterLabel}
                title={title}
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Fullscreen Image Gallery Lightbox */}
      {galleryImages.length > 0 ? (
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={title}
              title={dict.projects.detail.galleryLabel}
            />
            <div className="mt-8">
              <ImageGallery
                images={galleryImages}
                title={title}
                locale={locale}
                closeLabel={dict.common.close}
              />
            </div>
          </div>
        </section>
      ) : null}

      <CTASection
        locale={locale}
        eyebrow={dict.home.finalCta.eyebrow}
        title={dict.projects.detail.enquiryTitle}
        subtitle={dict.projects.detail.enquiryDescription}
        primaryAction={{
          label: dict.projects.detail.enquiryCta,
          href: `/${locale}/request-quote`,
        }}
        secondaryAction={{
          label: dict.common.contactUs,
          href: `/${locale}/contact`,
        }}
      />
    </>
  );
}
