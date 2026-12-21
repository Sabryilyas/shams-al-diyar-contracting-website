'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';
import { getDictionary } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface LanguageSelectorProps {
  locale: Locale;
  variant?: 'header' | 'mobile';
  onSwitch?: () => void;
}

export function LanguageSelector({
  locale,
  variant = 'header',
  onSwitch,
}: LanguageSelectorProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { setLocale } = useDemoStore();
  const dict = getDictionary(locale);

  const targetLocale: Locale = locale === 'en' ? 'ar' : 'en';

  const buildTargetHref = (): string => {
    const currentPath = pathname || `/${locale}`;
    if (/^\/(en|ar)(\/|$)/.test(currentPath)) {
      return currentPath.replace(/^\/(en|ar)(?=\/|$)/, `/${targetLocale}`);
    }
    return `/${targetLocale}${currentPath === '/' ? '' : currentPath}`;
  };

  const handleToggle = () => {
    setLocale(targetLocale);
    const nextHref = buildTargetHref();
    if (onSwitch) onSwitch();
    router.push(nextHref);
  };

  if (variant === 'mobile') {
    return (
      <button
        type="button"
        onClick={handleToggle}
        className="flex w-full items-center justify-between border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3 text-sm font-semibold text-[#082840] transition-colors hover:border-[#082840]"
      >
        <span className="flex items-center gap-2">
          <Globe aria-hidden="true" className="h-4 w-4 text-[#C49A35]" />
          <span>{dict.common.languageLabel}</span>
        </span>
        <span className="font-bold text-[#082840]">{dict.common.switchLanguage}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`${dict.common.languageLabel}: ${dict.common.switchLanguage}`}
      className="inline-flex shrink-0 items-center gap-1.5 border border-[#DCE2E8] bg-white px-2.5 py-2 text-xs font-bold text-[#082840] transition-colors hover:border-[#082840] hover:bg-[#F4F5F6] sm:px-3"
    >
      <Globe aria-hidden="true" className="h-3.5 w-3.5 text-[#C49A35]" />
      <span>{dict.common.switchLanguage}</span>
    </button>
  );
}
