import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { getDictionary } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import type { Locale } from '@/types';

export interface QualitySafetySectionProps {
  locale: Locale;
}

export function QualitySafetySection({ locale }: QualitySafetySectionProps) {
  const dict = getDictionary(locale);

  return (
    <section className="border-y border-[#DCE2E8] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={dict.home.qualitySafety.eyebrow}
              title={dict.home.qualitySafety.headline}
              subtitle={dict.home.qualitySafety.subheadline}
            />

            <ul className="mt-7 space-y-3.5">
              {dict.home.qualitySafety.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3 text-sm font-medium text-[#082840]"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href={`/${locale}/quality-safety`}
                className="inline-flex items-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
              >
                <span>{dict.home.qualitySafety.cta}</span>
                <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative border border-[#DCE2E8] bg-[#061B2C] p-3">
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                <Image
                  src={BRAND_ASSETS.qualityInspection}
                  alt={dict.home.qualitySafety.headline}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061B2C]/70 via-transparent to-transparent"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 bg-[#082840] px-4 py-3 text-xs text-white">
                <div className="flex items-center gap-2">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
                  <span className="font-semibold">
                    {locale === 'ar'
                      ? 'فحص ميداني مرحلي والتزام بسلامة الموقع'
                      : 'Stage-by-Stage Site Inspection & HSE Discipline'}
                  </span>
                </div>
                <span className="hidden font-bold uppercase tracking-wider text-[#C49A35] sm:inline">
                  {dict.common.dohaQatar}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
