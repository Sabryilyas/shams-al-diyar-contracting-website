import React from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase } from 'lucide-react';
import { getDictionary } from '@/i18n/use-dictionary';
import type { Locale } from '@/types';

export interface CareerCtaSectionProps {
  locale: Locale;
}

export function CareerCtaSection({ locale }: CareerCtaSectionProps) {
  const dict = getDictionary(locale);

  return (
    <section className="border-t border-[#DCE2E8] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border border-[#DCE2E8] bg-[#F4F5F6] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-2xl items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[#C49A35] bg-[#082840] text-[#C49A35] sm:flex">
              <Briefcase aria-hidden="true" className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
                {dict.home.careerCta.eyebrow}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-[#082840] sm:text-3xl">
                {dict.home.careerCta.headline}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#485563] sm:text-base">
                {dict.home.careerCta.subheadline}
              </p>
            </div>
          </div>

          <Link
            href={`/${locale}/careers`}
            className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#082840] bg-white px-6 py-3.5 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white"
          >
            <span>{dict.home.careerCta.cta}</span>
            <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
