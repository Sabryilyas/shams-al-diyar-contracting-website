import React from 'react';
import { Check } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { PROJECT_APPROACH_STEPS } from '@/data/corporate-content';
import { getDictionary, getLocalizedList, getLocalizedText } from '@/i18n/use-dictionary';
import type { Locale } from '@/types';

export interface ApproachSectionProps {
  locale: Locale;
}

export function ApproachSection({ locale }: ApproachSectionProps) {
  const dict = getDictionary(locale);

  return (
    <section className="bg-[#F4F5F6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dict.home.approach.eyebrow}
          title={dict.home.approach.headline}
          subtitle={dict.home.approach.subheadline}
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {PROJECT_APPROACH_STEPS.map((step) => {
            const deliverables = getLocalizedList(step.deliverables, locale);
            return (
              <div
                key={step.stepNumber}
                className="flex flex-col border border-[#DCE2E8] border-t-4 border-t-[#C49A35] bg-white p-5"
              >
                <span className="tabular-nums text-2xl font-bold text-[#C49A35]">
                  {step.stepNumber}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#082840]">
                  {getLocalizedText(step.title, locale)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#485563]">
                  {getLocalizedText(step.summary, locale)}
                </p>

                <ul className="mt-auto space-y-1.5 border-t border-[#F4F5F6] pt-4 text-[11px] font-medium text-[#082840]">
                  {deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
