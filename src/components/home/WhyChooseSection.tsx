import React from 'react';
import { IconByName } from '@/components/shared/IconByName';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { getDictionary } from '@/i18n/use-dictionary';
import type { Locale } from '@/types';

export interface WhyChooseSectionProps {
  locale: Locale;
}

export function WhyChooseSection({ locale }: WhyChooseSectionProps) {
  const dict = getDictionary(locale);

  return (
    <section className="relative overflow-hidden bg-[#082840] py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-25"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dict.home.whyChoose.eyebrow}
          title={dict.home.whyChoose.headline}
          subtitle={dict.home.whyChoose.subheadline}
          theme="dark"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.home.whyChoose.items.map((item, idx) => (
            <div
              key={item.title}
              className="flex flex-col border border-white/15 bg-[#061B2C]/80 p-6 transition-colors hover:border-[#C49A35]"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center border border-[#C49A35]/40 bg-[#C49A35]/10 text-[#C49A35]">
                  <IconByName name={item.iconName} className="h-5 w-5" />
                </span>
                <span className="tabular-nums text-xs font-bold text-slate-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
