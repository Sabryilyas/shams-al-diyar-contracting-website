'use client';

import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { getDictionary } from '@/i18n/use-dictionary';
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
      className="fixed bottom-4 end-4 z-30 flex flex-col gap-2.5 sm:bottom-6 sm:end-6"
    >
      <a
        href={state.siteSettings.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${dict.common.whatsapp} (${state.siteSettings.phone})`}
        className="group inline-flex items-center gap-2 border border-[#166534] bg-[#15803D] px-3.5 py-2.5 text-xs font-bold text-white shadow-lg transition-all hover:bg-[#166534] sm:px-4"
      >
        <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">{dict.common.whatsapp}</span>
      </a>

      <a
        href={phoneHref}
        aria-label={`${dict.common.callNow} ${state.siteSettings.phone}`}
        className="group inline-flex items-center gap-2 border border-[#C49A35] bg-[#082840] px-3.5 py-2.5 text-xs font-bold text-white shadow-lg transition-all hover:bg-[#061B2C] sm:px-4"
      >
        <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
        <span className="hidden sm:inline">{dict.common.callNow}</span>
      </a>
    </div>
  );
}
