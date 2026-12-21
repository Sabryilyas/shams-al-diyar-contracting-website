'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Info } from 'lucide-react';
import { IndustryCard } from '@/components/shared/IndustryCard';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { getDictionary } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface IndustriesSectionProps {
  locale: Locale;
}

export function IndustriesSection({ locale }: IndustriesSectionProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();

  return (
    <section className="bg-[#F4F5F6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={dict.home.industries.eyebrow}
            title={dict.home.industries.headline}
            subtitle={dict.home.industries.subheadline}
          />
          <Link
            href={`/${locale}/industries`}
            className="inline-flex shrink-0 items-center gap-2 border border-[#082840] bg-white px-5 py-3 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white"
          >
            <span>{dict.home.industries.viewAllCta}</span>
            <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
          </Link>
        </div>

        <div className="mt-6 flex items-start gap-2.5 border-s-4 border-[#C49A35] bg-white px-4 py-3 text-xs text-[#485563]">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" />
          <span>{dict.home.industries.marketDisclaimer}</span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {state.industries.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
