'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, FolderKanban, RotateCcw } from 'lucide-react';
import { CTASection } from '@/components/shared/CTASection';
import { PageHero } from '@/components/shared/PageHero';
import { ProjectCard } from '@/components/shared/ProjectCard';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { PROJECT_APPROACH_STEPS } from '@/data/corporate-content';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale, ProjectItem } from '@/types';

export interface ProjectsViewProps {
  locale: Locale;
}

type ProjectFilterId =
  | 'all'
  | 'ongoing'
  | 'completed'
  | 'residential'
  | 'commercial'
  | 'industrial'
  | 'renovation';

function matchesProjectFilter(project: ProjectItem, filter: ProjectFilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'ongoing' || filter === 'completed') {
    return project.status === filter;
  }

  const sectorText = `${project.sector} ${project.category.en} ${project.category.ar}`.toLowerCase();
  if (filter === 'residential') {
    return sectorText.includes('residential') || sectorText.includes('villa') || sectorText.includes('سكني');
  }
  if (filter === 'commercial') {
    return sectorText.includes('commercial') || sectorText.includes('office') || sectorText.includes('تجار');
  }
  if (filter === 'industrial') {
    return sectorText.includes('industrial') || sectorText.includes('warehouse') || sectorText.includes('صناع');
  }
  if (filter === 'renovation') {
    return (
      sectorText.includes('renovation') ||
      sectorText.includes('fit-out') ||
      sectorText.includes('refurbish') ||
      sectorText.includes('تجديد') ||
      sectorText.includes('تشطيب')
    );
  }
  return true;
}

export function ProjectsView({ locale }: ProjectsViewProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('all');

  const projects = state.projects;

  const filterOptions: { id: ProjectFilterId; label: string }[] = [
    { id: 'all', label: dict.projects.filters.all },
    { id: 'ongoing', label: dict.projects.filters.ongoing },
    { id: 'completed', label: dict.projects.filters.completed },
    { id: 'residential', label: dict.projects.filters.residential },
    { id: 'commercial', label: dict.projects.filters.commercial },
    { id: 'industrial', label: dict.projects.filters.industrial },
    { id: 'renovation', label: dict.projects.filters.renovation },
  ];

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesProjectFilter(project, activeFilter)),
    [projects, activeFilter]
  );

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={dict.projects.hero.eyebrow}
        title={dict.projects.hero.title}
        subtitle={dict.projects.hero.subtitle}
        backgroundImage={BRAND_ASSETS.heroConstructionSite}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.breadcrumbs.projects },
        ]}
      />

      {/* Filter Bar & Portfolio Grid / Refined Empty State */}
      <section className="border-b border-[#DCE2E8] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 border-b border-[#DCE2E8] pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label={dict.projects.hero.title}
              className="flex flex-wrap gap-2"
            >
              {filterOptions.map((opt) => {
                const isActive = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(opt.id)}
                    className={`border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'border-[#082840] bg-[#082840] text-white'
                        : 'border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <span className="tabular-nums text-xs font-bold uppercase tracking-wider text-[#485563]">
              {filteredProjects.length} / {projects.length}
            </span>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-[#DCE2E8] bg-[#F4F5F6] p-8 sm:p-14">
              <div className="mx-auto max-w-2xl text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center border border-[#C49A35] bg-white text-[#082840]">
                  <FolderKanban aria-hidden="true" className="h-8 w-8 text-[#C49A35]" />
                </div>

                <h2 className="text-2xl font-bold text-[#082840]">
                  {dict.projects.emptyState.title}
                </h2>
                <p className="mt-3.5 text-sm leading-relaxed text-[#485563] sm:text-base">
                  {dict.projects.emptyState.description}
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                  {projects.length > 0 && activeFilter !== 'all' ? (
                    <button
                      type="button"
                      onClick={() => setActiveFilter('all')}
                      className="inline-flex items-center gap-2 border border-[#082840] bg-white px-5 py-3 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white"
                    >
                      <RotateCcw aria-hidden="true" className="h-4 w-4" />
                      <span>{dict.projects.filters.all}</span>
                    </button>
                  ) : null}

                  <Link
                    href={`/${locale}/request-quote`}
                    className="inline-flex items-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
                  >
                    <span>{dict.projects.emptyState.primaryCta}</span>
                    <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
                  </Link>

                  <Link
                    href={`/${locale}/services`}
                    className="inline-flex items-center gap-2 border border-[#082840] bg-white px-6 py-3 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white"
                  >
                    <span>{dict.projects.emptyState.secondaryCta}</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Transparent Delivery Workflow (gives visitors concrete governance context without fabricating projects) */}
      <section className="bg-[#F4F5F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.approach.eyebrow}
            title={dict.home.approach.headline}
            subtitle={dict.home.approach.subheadline}
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-5">
            {PROJECT_APPROACH_STEPS.map((step) => (
              <article
                key={step.slug}
                className="flex flex-col border border-[#DCE2E8] bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="tabular-nums bg-[#082840] px-2.5 py-1 text-xs font-bold text-[#C49A35]">
                    {step.stepNumber}
                  </span>
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-[#C49A35]" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#082840]">
                  {getLocalizedText(step.title, locale)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#485563]">
                  {getLocalizedText(step.summary, locale)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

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
