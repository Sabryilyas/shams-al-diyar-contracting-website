import React from 'react';
import { CTASection } from '@/components/shared/CTASection';
import { getDictionary } from '@/i18n/use-dictionary';
import type { Locale } from '@/types';

export interface FinalCtaSectionProps {
  locale: Locale;
}

export function FinalCtaSection({ locale }: FinalCtaSectionProps) {
  const dict = getDictionary(locale);

  return (
    <CTASection
      locale={locale}
      eyebrow={dict.home.finalCta.eyebrow}
      title={dict.home.finalCta.headline}
      subtitle={dict.home.finalCta.subheadline}
      primaryAction={{
        label: dict.home.finalCta.primaryCta,
        href: `/${locale}/request-quote`,
      }}
      secondaryAction={{
        label: dict.home.finalCta.secondaryCta,
        href: `/${locale}/contact`,
      }}
      variant="navy"
    />
  );
}
