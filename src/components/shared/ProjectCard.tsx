import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { getDictionary, getLocalizedList, getLocalizedText } from '@/i18n/use-dictionary';
import type { Locale, ProjectItem } from '@/types';

export interface ProjectCardProps {
  project: ProjectItem;
  locale: Locale;
}

export function ProjectCard({ project, locale }: ProjectCardProps) {
  const dict = getDictionary(locale);
  const title = getLocalizedText(project.title, locale);
  const category = getLocalizedText(project.category, locale);
  const location = getLocalizedText(project.location, locale);
  const summary = getLocalizedText(project.summary, locale);
  const scope = getLocalizedList(project.scope, locale).slice(0, 3);
  const statusLabel =
    dict.projects.detail.statusLabels[project.status] ?? project.status;

  const statusClasses =
    project.status === 'completed'
      ? 'bg-emerald-900/90 text-emerald-100 border-emerald-400/40'
      : project.status === 'ongoing'
        ? 'bg-[#C49A35] text-[#061B2C] border-[#C49A35]'
        : 'bg-[#082840]/90 text-white border-white/25';

  return (
    <article className="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
        <Image
          src={project.image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061B2C]/75 via-transparent to-transparent"
        />

        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${statusClasses}`}
          >
            {statusLabel}
          </span>
          {project.year ? (
            <span className="tabular-nums bg-[#061B2C]/85 px-2 py-0.5 text-xs font-semibold text-white">
              {project.year}
            </span>
          ) : null}
        </div>

        <div className="absolute inset-x-3 bottom-3">
          <span className="inline-block bg-[#061B2C]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F4D98C]">
            {category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold leading-snug text-[#082840]">
          <Link href={`/${locale}/projects/${project.slug}`}>{title}</Link>
        </h3>

        <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#485563]">
          <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
          <span>{location}</span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#485563]">{summary}</p>

        {scope.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F4F5F6] pt-4">
            {scope.map((item, idx) => (
              <span
                key={idx}
                className="border border-[#DCE2E8] bg-[#F4F5F6] px-2 py-0.5 text-[11px] font-medium text-[#082840]"
              >
                {item}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-auto pt-5">
          <Link
            href={`/${locale}/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#082840] transition-colors hover:text-[#C49A35]"
          >
            <span>{dict.common.viewDetails}</span>
            <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
