import React from 'react';
import Image from 'next/image';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/layout/Breadcrumbs';
import { BRAND_ASSETS } from '@/lib/constants';
import type { Locale } from '@/types';

export interface PageHeroProps {
  locale: Locale;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  badge?: string;
  children?: React.ReactNode;
}

export function PageHero({
  locale,
  eyebrow,
  title,
  subtitle,
  backgroundImage = BRAND_ASSETS.heroDohaSkyline,
  breadcrumbs,
  badge,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#061B2C] text-white">
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#061B2C]/85 via-[#082840]/85 to-[#061B2C]"
        />
      </div>

      {/* Subtle architectural accent rule */}
      <div aria-hidden="true" className="relative h-1 w-full bg-[#C49A35]" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-18">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <Breadcrumbs locale={locale} items={breadcrumbs} theme="dark" className="mb-5 sm:mb-6" />
        ) : null}

        <div className="max-w-3xl">
          {eyebrow || badge ? (
            <div className="mb-3.5 flex flex-wrap items-center gap-3 sm:mb-4">
              {eyebrow ? (
                <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
                  <span aria-hidden="true" className="h-[2px] w-7 bg-[#C49A35]" />
                  {eyebrow}
                </span>
              ) : null}
              {badge ? (
                <span className="inline-flex items-center border border-[#C49A35]/50 bg-[#C49A35]/15 px-2.5 py-0.5 text-xs font-semibold text-[#F4D98C]">
                  {badge}
                </span>
              ) : null}
            </div>
          ) : null}

          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          {subtitle ? (
            <p className="mt-3.5 text-[15px] leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">
              {subtitle}
            </p>
          ) : null}

          {children ? <div className="mt-6 sm:mt-7">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
