'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface CompanyIntroSectionProps {
  locale: Locale;
}

export function CompanyIntroSection({ locale }: CompanyIntroSectionProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const overrides = state.siteSettings.contentOverrides;

  const bodyCopy = overrides?.aboutStory
    ? getLocalizedText(overrides.aboutStory, locale)
    : dict.home.companyIntro.bodyParagraph;

  const factCards = [
    {
      label: dict.home.companyIntro.facts.sriLankaLabel,
      value: dict.home.companyIntro.facts.sriLankaValue,
    },
    {
      label: dict.home.companyIntro.facts.qatarLabel,
      value: dict.home.companyIntro.facts.qatarValue,
    },
    {
      label: dict.home.companyIntro.facts.leadershipLabel,
      value: state.siteSettings.ownerName || dict.home.companyIntro.facts.leadershipValue,
    },
    {
      label: dict.home.companyIntro.facts.locationLabel,
      value: dict.home.companyIntro.facts.locationValue,
    },
  ];

  return (
    <section className="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Architectural Photo Column */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -end-3 h-full w-full border-2 border-[#C49A35]"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DCE2E8] bg-[#061B2C]">
                <Image
                  src={BRAND_ASSETS.aboutArchitecture}
                  alt={dict.home.companyIntro.headline}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Copy & Key Facts Column */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={dict.home.companyIntro.eyebrow}
              title={dict.home.companyIntro.headline}
            />

            <p className="mt-5 text-base font-medium leading-relaxed text-[#082840] sm:text-lg">
              {dict.home.companyIntro.leadParagraph}
            </p>
            <p className="mt-3.5 text-base leading-relaxed text-[#485563]">{bodyCopy}</p>

            {/* Mission / Vision live preview when overridden or standard concise alignment */}
            {overrides?.mission || overrides?.vision ? (
              <div className="mt-5 grid grid-cols-1 gap-4 border-s-2 border-[#C49A35] bg-[#F4F5F6] p-4 sm:grid-cols-2">
                {overrides.mission ? (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                      {dict.about.missionVision.missionTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#485563]">
                      {getLocalizedText(overrides.mission, locale)}
                    </p>
                  </div>
                ) : null}
                {overrides.vision ? (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                      {dict.about.missionVision.visionTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#485563]">
                      {getLocalizedText(overrides.vision, locale)}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {factCards.map((fact) => (
                <div
                  key={fact.label}
                  className="border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3.5"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#485563]">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#082840]">{fact.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href={`/${locale}/about`}
                className="inline-flex items-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
              >
                <span>{dict.home.companyIntro.cta}</span>
                <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
