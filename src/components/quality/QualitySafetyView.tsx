'use client';

import React from 'react';
import Image from 'next/image';
import { Check, Clock, FileCheck2, HardHat, ShieldAlert } from 'lucide-react';
import { CTASection } from '@/components/shared/CTASection';
import { IconByName } from '@/components/shared/IconByName';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/shared/SectionHeading';
import {
  CERTIFICATION_PLACEHOLDERS,
  QUALITY_SAFETY_PILLARS,
} from '@/data/corporate-content';
import { getDictionary, getLocalizedList, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import type { Locale } from '@/types';

export interface QualitySafetyViewProps {
  locale: Locale;
}

export function QualitySafetyView({ locale }: QualitySafetyViewProps) {
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={dict.qualitySafety.hero.eyebrow}
        title={dict.qualitySafety.hero.title}
        subtitle={dict.qualitySafety.hero.subtitle}
        backgroundImage={BRAND_ASSETS.qualityInspection}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.breadcrumbs.qualitySafety },
        ]}
      />

      {/* Intro Section */}
      <section className="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={dict.home.qualitySafety.eyebrow}
                title={dict.qualitySafety.intro.title}
              />
              <p className="mt-5 text-base leading-relaxed text-[#485563] sm:text-lg">
                {dict.qualitySafety.intro.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#DCE2E8] pt-6">
                {dict.home.qualitySafety.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#082840]">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -end-3 h-full w-full border-2 border-[#C49A35]"
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DCE2E8] bg-[#061B2C]">
                  <Image
                    src={BRAND_ASSETS.qualityInspection}
                    alt={dict.qualitySafety.intro.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Quality & Safety Pillars */}
      <section className="border-b border-[#DCE2E8] bg-[#F4F5F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.qualitySafety.hero.eyebrow}
            title={dict.qualitySafety.pillarsTitle}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {QUALITY_SAFETY_PILLARS.map((pillar) => {
              const title = getLocalizedText(pillar.title, locale);
              const description = getLocalizedText(pillar.description, locale);
              const highlights = getLocalizedList(pillar.highlights, locale);

              return (
                <article
                  key={pillar.id}
                  className="flex flex-col border border-[#DCE2E8] bg-white p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#082840] text-[#C49A35]">
                      <IconByName name={pillar.iconName} className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold text-[#082840]">{title}</h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#485563] sm:text-base">
                    {description}
                  </p>

                  {highlights.length > 0 ? (
                    <ul className="mt-5 space-y-2 border-t border-[#F4F5F6] pt-4 text-sm text-[#082840]">
                      {highlights.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Site Procedures & Supervision / Staff Training */}
      <section className="border-b border-[#DCE2E8] bg-[#061B2C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.qualitySafety.hero.eyebrow}
            title={dict.qualitySafety.proceduresTitle}
            subtitle={dict.qualitySafety.proceduresSubtitle}
            theme="dark"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.qualitySafety.procedures.map((proc) => (
              <article
                key={proc.step}
                className="flex flex-col border border-white/15 bg-[#082840] p-6"
              >
                <span className="tabular-nums inline-flex w-fit bg-[#C49A35] px-2.5 py-1 text-xs font-bold text-[#061B2C]">
                  {proc.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{proc.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{proc.description}</p>
              </article>
            ))}
          </div>

          {/* Staff Training & Supervision Structure */}
          <div className="mt-10 border border-white/15 border-s-4 border-s-[#C49A35] bg-[#082840] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#061B2C] text-[#C49A35]">
                <HardHat aria-hidden="true" className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {dict.qualitySafety.trainingTitle}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  {dict.qualitySafety.trainingDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Approvals — Awaiting Management Documents (NO Fake ISO Badges) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.about.licenses.eyebrow}
            title={dict.qualitySafety.certificationsTitle}
            subtitle={dict.qualitySafety.certificationsSubtitle}
          />

          <div
            role="note"
            className="mt-6 flex items-start gap-3 border border-[#C49A35]/60 bg-[#C49A35]/10 p-4 text-sm text-[#082840]"
          >
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" />
            <p className="leading-relaxed">{dict.qualitySafety.certificationsDisclaimer}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CERTIFICATION_PLACEHOLDERS.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col border border-dashed border-[#DCE2E8] bg-[#F4F5F6] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <FileCheck2 aria-hidden="true" className="h-5 w-5 text-[#082840]" />
                  <span className="inline-flex items-center gap-1.5 border border-[#C49A35]/50 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#082840]">
                    <Clock aria-hidden="true" className="h-3 w-3 text-[#C49A35]" />
                    <span>{getLocalizedText(cert.statusLabel, locale)}</span>
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#082840]">
                  {getLocalizedText(cert.title, locale)}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#C49A35]">
                  {getLocalizedText(cert.authorityOrStandard, locale)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#485563]">
                  {getLocalizedText(cert.description, locale)}
                </p>
              </article>
            ))}
          </div>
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
