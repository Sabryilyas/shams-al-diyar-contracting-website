'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { FloatingContactActions } from '@/components/layout/FloatingContactActions';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { getLocalizedText } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale, PublicBootstrapData } from '@/types';

export interface SiteShellProps {
  locale: Locale;
  initialPublicData?: PublicBootstrapData;
  children: React.ReactNode;
}

export function SiteShell({ locale, initialPublicData, children }: SiteShellProps) {
  const { state, isHydrated, setLocale, hydratePublicData } = useDemoStore();

  useEffect(() => {
    if (initialPublicData) {
      hydratePublicData(initialPublicData);
    }
  }, [initialPublicData, hydratePublicData]);

  useEffect(() => {
    if (state.locale !== locale) {
      setLocale(locale);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, isHydrated]);

  const topBanner = state.banners.find(
    (banner) => banner.active && banner.placement === 'top_announcement'
  );

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-[#485563]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-[#082840] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        {locale === 'ar' ? 'انتقل إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      {topBanner ? (
        <div
          className={`border-b px-4 py-2 text-center text-xs font-medium sm:px-6 ${
            topBanner.variant === 'gold'
              ? 'border-[#b0892a] bg-[#C49A35] text-[#061B2C]'
              : topBanner.variant === 'surface'
                ? 'border-[#DCE2E8] bg-[#F4F5F6] text-[#082840]'
                : 'border-white/10 bg-[#082840] text-white'
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="font-bold">{getLocalizedText(topBanner.title, locale)}</span>
            {topBanner.subtitle ? (
              <span className="opacity-90">{getLocalizedText(topBanner.subtitle, locale)}</span>
            ) : null}
            {topBanner.ctaLabel && topBanner.ctaHref ? (
              <Link href={topBanner.ctaHref} className="font-bold underline">
                {getLocalizedText(topBanner.ctaLabel, locale)}
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}

      <Header locale={locale} />

      <main id="main-content" className="min-w-0 flex-1">
        {children}
      </main>

      <Footer locale={locale} />
      <FloatingContactActions locale={locale} />
    </div>
  );
}
