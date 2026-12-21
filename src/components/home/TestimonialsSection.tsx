'use client';

import React from 'react';
import { Quote } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { getLocalizedText } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface TestimonialsSectionProps {
  locale: Locale;
}

/**
 * Strict no-fabrication policy:
 * Renders ONLY when management has added visible client testimonials via /admin-preview.
 */
export function TestimonialsSection({ locale }: TestimonialsSectionProps) {
  const { state } = useDemoStore();
  const visible = state.testimonials.filter((item) => item.visible);

  if (visible.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-[#DCE2E8] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={locale === 'ar' ? 'شهادات العملاء' : 'CLIENT FEEDBACK'}
          title={locale === 'ar' ? 'ثقة عملائنا في الدوحة' : 'CLIENT ENDORSEMENTS'}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border border-[#DCE2E8] bg-[#F4F5F6] p-6"
            >
              <div>
                <Quote aria-hidden="true" className="mb-3 h-6 w-6 text-[#C49A35]" />
                <p className="text-sm leading-relaxed text-[#082840]">
                  “{getLocalizedText(item.quote, locale)}”
                </p>
              </div>

              <footer className="mt-5 border-t border-[#DCE2E8] pt-4">
                <p className="text-sm font-bold text-[#082840]">
                  {getLocalizedText(item.authorName, locale)}
                </p>
                <p className="text-xs text-[#485563]">
                  {getLocalizedText(item.roleOrCompany, locale)}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
