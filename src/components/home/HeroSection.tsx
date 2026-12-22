'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Building2, CalendarCheck2, ShieldCheck, UserCheck } from 'lucide-react';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const { siteSettings, banners } = state;

  const headline = siteSettings.contentOverrides?.heroHeadline
    ? getLocalizedText(siteSettings.contentOverrides.heroHeadline, locale)
    : dict.home.hero.headline;

  const subheadline = siteSettings.contentOverrides?.heroSubheadline
    ? getLocalizedText(siteSettings.contentOverrides.heroSubheadline, locale)
    : dict.home.hero.subheadline;

  const heroBanner = banners.find(
    (b) => b.active && b.placement === 'hero_highlight'
  );

  const resolveLocalizedHref = (rawHref?: string) => {
    if (!rawHref) return `/${locale}/request-quote`;
    if (/^\/(en|ar)(\/|$)/.test(rawHref)) {
      return rawHref.replace(/^\/(en|ar)(?=\/|$)/, `/${locale}`);
    }
    return rawHref;
  };

  return (
    <section className="relative overflow-hidden bg-[#061B2C] text-white">
      {/* Background Photography with Deep Navy Architectural Scrim */}
      <div className="absolute inset-0">
        <Image
          src={BRAND_ASSETS.heroDohaSkyline}
          alt={dict.common.brandName}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061B2C]/95 via-[#082840]/88 to-[#061B2C]/75 rtl:bg-gradient-to-l"
        />
      </div>

      {/* Gold Architectural Top Accent Line */}
      <div aria-hidden="true" className="relative h-1 w-full bg-[#C49A35]" />

      <div className="relative mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Primary Hero Copy Column */}
          <div className="lg:col-span-7">
            <div className="mb-3.5 inline-flex items-center gap-2.5 sm:mb-5 sm:gap-3">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#C49A35] sm:w-8" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C49A35] sm:text-xs sm:tracking-[0.18em]">
                {dict.home.hero.eyebrow}
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {headline}
            </h1>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">
              {subheadline}
            </p>

            {/* Hero Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href={`/${locale}/request-quote`}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xs bg-[#C49A35] px-6 py-3 text-sm font-bold text-[#061B2C] shadow-md transition-colors hover:bg-[#d3aa47]"
              >
                <span>{dict.home.hero.primaryCta}</span>
                <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
              </Link>

              <Link
                href={`/${locale}/services`}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xs border border-white/35 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C49A35] hover:text-[#C49A35]"
              >
                <span>{dict.home.hero.secondaryCta}</span>
              </Link>
            </div>

            {/* Active Hero Highlight Banner from DemoStore */}
            {heroBanner ? (
              <div className="mt-8 border-s-4 border-[#C49A35] bg-[#082840]/90 px-4 py-3.5 backdrop-blur-xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C49A35]">
                      {getLocalizedText(heroBanner.title, locale)}
                    </p>
                    {heroBanner.subtitle ? (
                      <p className="mt-0.5 text-xs text-slate-200 sm:text-sm">
                        {getLocalizedText(heroBanner.subtitle, locale)}
                      </p>
                    ) : null}
                  </div>
                  {heroBanner.ctaLabel ? (
                    <Link
                      href={resolveLocalizedHref(heroBanner.ctaHref)}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#F4D98C] hover:underline"
                    >
                      <span>{getLocalizedText(heroBanner.ctaLabel, locale)}</span>
                      <ArrowRight aria-hidden="true" className="rtl-flip h-3.5 w-3.5" />
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>

          {/* Architectural Brand & Site Overview Panel */}
          <div className="lg:col-span-5">
            <div className="border border-white/15 bg-[#082840]/90 p-5 shadow-2xl sm:p-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#061B2C]">
                <Image
                  src={BRAND_ASSETS.heroConstructionSite}
                  alt={dict.common.brandName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between gap-3">
                  <div className="relative h-12 w-16 shrink-0 border border-white/30 bg-white p-1">
                    <Image
                      src={BRAND_ASSETS.logo}
                      alt={getLocalizedText(siteSettings.companyName, locale)}
                      fill
                      sizes="64px"
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0 text-end">
                    <p className="truncate text-xs font-bold uppercase tracking-wider text-[#C49A35]">
                      {getLocalizedText(siteSettings.slogan, locale)}
                    </p>
                    <p className="truncate text-xs text-white">
                      {getLocalizedText(siteSettings.cityCountry, locale)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Corporate Fact Grid */}
              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3 lg:grid-cols-1">
                <div className="flex items-start gap-3">
                  <CalendarCheck2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]"
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      {dict.home.hero.trustItems.rootsLabel}
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {dict.home.hero.trustItems.rootsValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]"
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      {dict.home.hero.trustItems.qatarLabel}
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {dict.home.hero.trustItems.qatarValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <UserCheck
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]"
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      {dict.home.hero.trustItems.ownerLabel}
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {dict.home.hero.trustItems.ownerValue}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
                <span>
                  {locale === 'ar'
                    ? '12 خدمة موثقة في ملف الشركة — الدوحة، قطر'
                    : '12 Documented Company Profile Trades — Doha, Qatar'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
