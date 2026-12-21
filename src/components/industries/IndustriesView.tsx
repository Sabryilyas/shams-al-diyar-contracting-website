'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Info } from 'lucide-react';
import { CTASection } from '@/components/shared/CTASection';
import { IconByName } from '@/components/shared/IconByName';
import { PageHero } from '@/components/shared/PageHero';
import { INDUSTRY_SERVICE_SLUGS } from '@/data/corporate-content';
import { getDictionary, getLocalizedList, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface IndustriesViewProps {
  locale: Locale;
}

export function IndustriesView({ locale }: IndustriesViewProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const industries = state.industries;
  const services = state.services;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={dict.industries.hero.eyebrow}
        title={dict.industries.hero.title}
        subtitle={dict.industries.hero.subtitle}
        backgroundImage={BRAND_ASSETS.heroDohaSkyline}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.breadcrumbs.industries },
        ]}
      />

      {/* Intended Service Markets Disclaimer */}
      <section className="border-b border-[#DCE2E8] bg-[#F4F5F6] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="note"
            className="flex items-start gap-3.5 border border-[#C49A35]/60 border-s-4 border-s-[#C49A35] bg-white p-5"
          >
            <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" />
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#082840]">
                {dict.industries.disclaimer.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#485563]">
                {dict.industries.disclaimer.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All 8 Target Sectors */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {industries.map((industry, idx) => {
            const title = getLocalizedText(industry.title, locale);
            const description = getLocalizedText(industry.description, locale);
            const highlights = getLocalizedList(industry.highlights, locale);
            const alignedSlugs = INDUSTRY_SERVICE_SLUGS[industry.slug] ?? [];
            const alignedServices = alignedSlugs
              .map((slug) => services.find((srv) => srv.slug === slug))
              .filter((srv): srv is NonNullable<typeof srv> => Boolean(srv));

            const reverseMedia = idx % 2 === 1;

            return (
              <article
                key={industry.id}
                id={industry.slug}
                className="scroll-mt-24 border border-[#DCE2E8] bg-white shadow-xs transition-colors hover:border-[#082840]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Image Panel */}
                  <div
                    className={`relative min-h-[240px] bg-[#061B2C] lg:col-span-5 lg:min-h-[320px] ${
                      reverseMedia ? 'lg:order-2' : ''
                    }`}
                  >
                    <Image
                      src={industry.image}
                      alt={title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061B2C]/75 via-[#061B2C]/20 to-transparent"
                    />
                    <div className="absolute bottom-4 start-4 flex items-center gap-2.5 bg-[#061B2C]/90 px-3 py-1.5 text-white">
                      <IconByName name={industry.iconName} className="h-4 w-4 text-[#C49A35]" />
                      <span className="tabular-nums text-xs font-bold text-[#C49A35]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs font-bold">{title}</span>
                    </div>
                  </div>

                  {/* Content & Linked Services */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 ${
                      reverseMedia ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-2xl font-bold text-[#082840]">{title}</h2>
                        <span className="border border-[#DCE2E8] bg-[#F4F5F6] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#485563]">
                          {dict.industries.disclaimer.title}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#485563] sm:text-base">
                        {description}
                      </p>

                      {highlights.length > 0 ? (
                        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {highlights.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-xs font-medium text-[#082840] sm:text-sm"
                            >
                              <Check
                                aria-hidden="true"
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {alignedServices.length > 0 ? (
                        <div className="mt-6 border-t border-[#DCE2E8] pt-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                            {dict.industries.relevantServicesLabel}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {alignedServices.map((srv) => (
                              <Link
                                key={srv.id}
                                href={`/${locale}/services/${srv.slug}`}
                                className="inline-flex items-center gap-1.5 border border-[#DCE2E8] bg-[#F4F5F6] px-3 py-1.5 text-xs font-semibold text-[#082840] transition-colors hover:border-[#082840] hover:bg-[#082840] hover:text-white"
                              >
                                <IconByName
                                  name={srv.iconName}
                                  className="h-3.5 w-3.5 text-[#C49A35]"
                                />
                                <span>{getLocalizedText(srv.title, locale)}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={`/${locale}/request-quote?sector=${encodeURIComponent(industry.slug)}`}
                        className="inline-flex items-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
                      >
                        <span>{dict.industries.requestQuoteCta}</span>
                        <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
                      </Link>
                      <Link
                        href={`/${locale}/services`}
                        className="inline-flex items-center gap-2 border border-[#DCE2E8] px-4 py-2.5 text-sm font-semibold text-[#082840] transition-colors hover:border-[#082840]"
                      >
                        <span>{dict.common.viewAll}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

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
