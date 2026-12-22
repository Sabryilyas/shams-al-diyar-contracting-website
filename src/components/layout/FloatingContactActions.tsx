'use client';

import React from 'react';
import { Phone } from 'lucide-react';
import { getDictionary } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface FloatingContactActionsProps {
  locale: Locale;
}

export function FloatingContactActions({ locale }: FloatingContactActionsProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const phoneHref = `tel:${state.siteSettings.phone.replace(/\s+/g, '')}`;

  return (
    <div
      aria-label={locale === 'ar' ? 'التواصل السريع' : 'Quick Contact Actions'}
      className="fixed bottom-4 end-4 z-30 flex flex-col items-end gap-2.5 sm:bottom-6 sm:end-6"
    >
      <a
        href={state.siteSettings.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${dict.common.whatsapp} (${state.siteSettings.phone})`}
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#25D366]/70 bg-[#082840] text-white shadow-xl transition-all hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#061B2C] sm:h-auto sm:w-auto sm:gap-2.5 sm:py-2 sm:ps-2 sm:pe-4"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 rounded-full bg-[#25D366]/25 opacity-75 animate-pulse sm:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BRAND_ASSETS.whatsappLogo}
          alt="WhatsApp"
          className="relative h-8 w-8 shrink-0 rounded-full object-cover sm:h-7 sm:w-7"
        />
        <span className="hidden whitespace-nowrap text-xs font-bold tracking-wide sm:inline">
          {dict.common.whatsapp}
        </span>
      </a>

      <a
        href={phoneHref}
        aria-label={`${dict.common.callNow} ${state.siteSettings.phone}`}
        className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C49A35] bg-[#061B2C]/95 text-white shadow-lg backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:bg-[#082840] sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-2.5"
      >
        <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
        <span className="hidden whitespace-nowrap text-xs font-bold sm:inline">
          {dict.common.callNow}
        </span>
      </a>
    </div>
  );
}
