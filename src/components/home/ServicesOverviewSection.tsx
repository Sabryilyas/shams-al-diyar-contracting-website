'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IconByName } from '@/components/shared/IconByName';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ServiceCard } from '@/components/shared/ServiceCard';
import { ADDITIONAL_PROJECT_SUPPORT, OVERVIEW_SERVICE_CATEGORIES } from '@/data/corporate-content';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface ServicesOverviewSectionProps {
  locale: Locale;
}

export function ServicesOverviewSection({ locale }: ServicesOverviewSectionProps) {
  const dict = getDictionary(locale);
  const { publishedServices } = useDemoStore();

  return (
    <section className="bg-[#F4F5F6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={dict.home.servicesOverview.eyebrow}
            title={dict.home.servicesOverview.headline}
            subtitle={dict.home.servicesOverview.subheadline}
          />
          <Link
            href={`/${locale}/services`}
            className="inline-flex shrink-0 items-center gap-2 border border-[#082840] bg-white px-5 py-3 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white"
          >
            <span>{dict.home.servicesOverview.viewAllCta}</span>
            <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
          </Link>
        </div>

        {/* 6 Broad Overview Categories */}
        <div className="mt-10">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#082840]">
              {dict.home.servicesOverview.categoriesHeading}
            </h3>
            <p className="text-xs text-[#485563]">
              {dict.home.servicesOverview.categoriesNote}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OVERVIEW_SERVICE_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/${locale}/services/${cat.slug}`}
                className="group flex flex-col justify-between border border-[#DCE2E8] bg-white p-5 transition-colors hover:border-[#082840]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
                      <IconByName name={cat.iconName} className="h-5 w-5" />
                    </span>
                    {cat.pendingApproval ? (
                      <span className="border border-[#C49A35]/60 bg-[#C49A35]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#082840]">
                        {dict.common.pendingApprovalBadge}
                      </span>
                    ) : null}
                  </div>
                  <h4 className="mt-4 text-base font-bold text-[#082840] group-hover:text-[#C49A35]">
                    {getLocalizedText(cat.title, locale)}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#485563]">
                    {getLocalizedText(cat.description, locale)}
                  </p>
                </div>
                <p className="mt-3 border-t border-[#F4F5F6] pt-2.5 text-[11px] font-semibold text-[#082840]">
                  {getLocalizedText(cat.includedTrades, locale)}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* 12 Documented Company Profile Services */}
        <div className="mt-12">
          <div className="mb-5 flex items-center justify-between border-b border-[#DCE2E8] pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#082840]">
              {dict.home.servicesOverview.coreServicesHeading}
            </h3>
            <span className="tabular-nums bg-[#082840] px-2.5 py-0.5 text-xs font-bold text-[#C49A35]">
              {publishedServices.length}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                locale={locale}
                index={index}
                compact
              />
            ))}
          </div>
        </div>

        {/* Additional Project Support from Company Profile */}
        <div className="mt-12 border border-[#DCE2E8] bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-bold text-[#082840]">
                {dict.services.overview.additionalSupportTitle}
              </h3>
              <p className="mt-1 text-xs text-[#485563]">
                {dict.services.overview.additionalSupportSubtitle}
              </p>
            </div>
            <Link
              href={`/${locale}/request-quote`}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] hover:text-[#C49A35]"
            >
              <span>{dict.common.requestQuote}</span>
              <ArrowRight aria-hidden="true" className="rtl-flip h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ADDITIONAL_PROJECT_SUPPORT.map((item) => (
              <div key={item.id} className="border-s-2 border-[#C49A35] bg-[#F4F5F6] p-3.5">
                <div className="mb-2 flex items-center gap-2 text-[#082840]">
                  <IconByName name={item.iconName} className="h-4 w-4 text-[#C49A35]" />
                  <h4 className="text-xs font-bold">{getLocalizedText(item.title, locale)}</h4>
                </div>
                <p className="text-[11px] leading-relaxed text-[#485563]">
                  {getLocalizedText(item.description, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
