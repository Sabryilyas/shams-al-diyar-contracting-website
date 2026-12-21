'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { CTASection } from '@/components/shared/CTASection';
import { IconByName } from '@/components/shared/IconByName';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ServiceCard } from '@/components/shared/ServiceCard';
import { ADDITIONAL_PROJECT_SUPPORT } from '@/data/corporate-content';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale, ServiceItem } from '@/types';

export interface ServicesOverviewViewProps {
  locale: Locale;
}

export function ServicesOverviewView({ locale }: ServicesOverviewViewProps) {
  const dict = getDictionary(locale);
  const { publishedServices, pendingServices } = useDemoStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const sortedPublished = useMemo(
    () => [...publishedServices].sort((a, b) => a.order - b.order),
    [publishedServices]
  );

  const sortedPending = useMemo(
    () => [...pendingServices].sort((a, b) => a.order - b.order),
    [pendingServices]
  );

  // Extract unique category labels in order of appearance
  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const srv of sortedPublished) {
      const enKey = srv.category.en;
      if (!seen.has(enKey)) {
        seen.set(enKey, getLocalizedText(srv.category, locale));
      }
    }
    return Array.from(seen.entries()).map(([key, label]) => ({ key, label }));
  }, [sortedPublished, locale]);

  const groupedPublished = useMemo(() => {
    const targetGroups =
      selectedCategory === 'all'
        ? categories
        : categories.filter((c) => c.key === selectedCategory);

    return targetGroups.map((group) => ({
      ...group,
      items: sortedPublished.filter((srv) => srv.category.en === group.key),
    }));
  }, [categories, selectedCategory, sortedPublished]);

  // Precompute global 1..N index map across published services for consistent numbering
  const orderIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    sortedPublished.forEach((srv, idx) => map.set(srv.id, idx));
    return map;
  }, [sortedPublished]);

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={dict.services.hero.eyebrow}
        title={dict.services.hero.title}
        subtitle={dict.services.hero.subtitle}
        backgroundImage={BRAND_ASSETS.heroConstructionSite}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.breadcrumbs.services },
        ]}
      />

      {/* 12 Confirmed Company Profile Services — Grouped Cleanly */}
      <section className="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={dict.common.publishedBadge}
              title={dict.services.overview.publishedTitle}
              subtitle={dict.services.overview.publishedSubtitle}
            />

            {/* Category filter tabs */}
            <div
              role="tablist"
              aria-label={dict.services.overview.publishedTitle}
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  selectedCategory === 'all'
                    ? 'border-[#082840] bg-[#082840] text-white'
                    : 'border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]'
                }`}
              >
                {dict.common.all} ({sortedPublished.length})
              </button>
              {categories.map((cat) => {
                const active = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                      active
                        ? 'border-[#082840] bg-[#082840] text-white'
                        : 'border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 space-y-12">
            {groupedPublished.map((group) => (
              <div key={group.key}>
                <div className="mb-6 flex items-center justify-between border-b border-[#DCE2E8] pb-3">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-5 w-1 bg-[#C49A35]" />
                    <h3 className="text-lg font-bold text-[#082840] sm:text-xl">
                      {group.label}
                    </h3>
                  </div>
                  <span className="tabular-nums text-xs font-bold uppercase tracking-wider text-[#485563]">
                    {group.items.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((service: ServiceItem) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      locale={locale}
                      index={orderIndexMap.get(service.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Additional Project Support Works */}
      <section className="border-b border-[#DCE2E8] bg-[#F4F5F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.common.publishedBadge}
            title={dict.services.overview.additionalSupportTitle}
            subtitle={dict.services.overview.additionalSupportSubtitle}
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ADDITIONAL_PROJECT_SUPPORT.map((item, idx) => (
              <article
                key={item.id}
                className="flex flex-col border border-[#DCE2E8] bg-white p-6 transition-colors hover:border-[#082840]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
                    <IconByName name={item.iconName} className="h-5 w-5" />
                  </div>
                  <span className="tabular-nums text-xs font-bold text-[#C49A35]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#082840]">
                  {getLocalizedText(item.title, locale)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#485563]">
                  {getLocalizedText(item.description, locale)}
                </p>
                <div className="mt-auto pt-4">
                  <Link
                    href={`/${locale}/request-quote`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]"
                  >
                    <span>{dict.services.overview.requestQuote}</span>
                    <ArrowRight aria-hidden="true" className="rtl-flip h-3.5 w-3.5 shrink-0" />
                  </Link>
                </div>
              </article>
            ))}

            {/* Quick Quotation Card completing the 6-slot 3x2 grid */}
            <article className="flex flex-col justify-between border border-[#082840] bg-[#082840] p-6 text-white">
              <div>
                <CheckCircle2 aria-hidden="true" className="h-7 w-7 text-[#C49A35]" />
                <h3 className="mt-4 text-lg font-bold text-white">
                  {dict.services.detail.ctaTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {dict.services.detail.ctaSubtitle}
                </p>
              </div>
              <div className="pt-5">
                <Link
                  href={`/${locale}/request-quote`}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#C49A35] px-4 py-3 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]"
                >
                  <span>{dict.services.overview.requestQuote}</span>
                  <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Broader Service Categories — Pending Management Approval */}
      {sortedPending.length > 0 ? (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={dict.common.pendingApprovalBadge}
              title={dict.services.overview.pendingTitle}
              subtitle={dict.services.overview.pendingSubtitle}
            />

            <div
              role="note"
              className="mt-6 flex items-start gap-3 border border-[#C49A35]/60 border-s-4 border-s-[#C49A35] bg-[#C49A35]/10 p-4 text-sm text-[#082840]"
            >
              <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" />
              <div className="flex flex-col gap-1">
                <span className="font-bold">{dict.services.detail.pendingBannerTitle}</span>
                <span className="text-[#485563]">{dict.services.detail.pendingBannerDescription}</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sortedPending.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  locale={locale}
                  showStatusBadge={true}
                  compact={true}
                />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-white py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 border border-[#DCE2E8] bg-[#F4F5F6] p-4 text-sm text-[#485563]">
              <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
              <span>{dict.services.overview.pendingSubtitle}</span>
            </div>
          </div>
        </section>
      )}

      <CTASection
        locale={locale}
        eyebrow={dict.home.finalCta.eyebrow}
        title={dict.home.finalCta.headline}
        subtitle={dict.home.finalCta.subheadline}
        primaryAction={{
          label: dict.home.finalCta.primaryCta,
          href: `/${locale}/request-quote`,
        }}
        secondaryAction={{
          label: dict.home.finalCta.secondaryCta,
          href: `/${locale}/contact`,
        }}
      />
    </>
  );
}
