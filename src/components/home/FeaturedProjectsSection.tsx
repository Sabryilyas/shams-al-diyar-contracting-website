'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FolderKanban } from 'lucide-react';
import { ProjectCard } from '@/components/shared/ProjectCard';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { getDictionary } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale, ProjectStatus } from '@/types';

export interface FeaturedProjectsSectionProps {
  locale: Locale;
}

type FilterTab = 'all' | ProjectStatus;

export function FeaturedProjectsSection({ locale }: FeaturedProjectsSectionProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const [filter, setFilter] = useState<FilterTab>('all');

  const projects = state.projects;
  const filteredProjects =
    filter === 'all'
      ? projects.slice(0, 6)
      : projects.filter((p) => p.status === filter).slice(0, 6);

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: dict.home.featuredProjects.filters.all },
    { id: 'ongoing', label: dict.home.featuredProjects.filters.ongoing },
    { id: 'completed', label: dict.home.featuredProjects.filters.completed },
    { id: 'upcoming', label: dict.home.featuredProjects.filters.upcoming },
  ];

  return (
    <section className="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={dict.home.featuredProjects.eyebrow}
            title={dict.home.featuredProjects.headline}
            subtitle={dict.home.featuredProjects.subheadline}
          />

          <div
            role="tablist"
            aria-label={dict.home.featuredProjects.headline}
            className="flex flex-wrap gap-2"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? 'border-[#082840] bg-[#082840] text-white'
                      : 'border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="mt-10 border border-[#DCE2E8] bg-[#F4F5F6] p-8 sm:p-12">
            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center border border-[#C49A35] bg-white text-[#082840]">
                <FolderKanban aria-hidden="true" className="h-7 w-7 text-[#C49A35]" />
              </div>
              <h3 className="text-xl font-bold text-[#082840]">
                {dict.home.featuredProjects.emptyTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#485563] sm:text-base">
                {dict.home.featuredProjects.emptyDescription}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3.5">
                <Link
                  href={`/${locale}/request-quote`}
                  className="inline-flex items-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
                >
                  <span>{dict.home.featuredProjects.emptyCta}</span>
                  <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
                </Link>
                <Link
                  href={`/${locale}/projects`}
                  className="inline-flex items-center gap-2 border border-[#082840] bg-white px-6 py-3 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white"
                >
                  <span>{dict.home.featuredProjects.viewAllCta}</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
