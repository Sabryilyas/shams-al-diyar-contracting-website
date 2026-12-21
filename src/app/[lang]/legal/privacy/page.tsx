import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FileWarning, Scale } from 'lucide-react';
import { CTASection } from '@/components/shared/CTASection';
import { PageHero } from '@/components/shared/PageHero';
import { getDictionary, isValidLocale } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { buildPageMetadata } from '@/seo/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    return {};
  }
  const dict = getDictionary(lang);
  return buildPageMetadata({
    locale: lang,
    pathname: '/legal/privacy',
    title: dict.legal.privacy.title,
    description: dict.legal.pendingDescription,
  });
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const p = dict.legal.privacy;

  return (
    <div>
      <PageHero
        locale={lang}
        eyebrow={p.eyebrow}
        title={p.title}
        subtitle={p.lastUpdated}
        backgroundImage={BRAND_ASSETS.aboutArchitecture}
        badge={dict.common.pendingApprovalBadge}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${lang}` },
          { label: dict.breadcrumbs.privacy },
        ]}
      />

      <section className="bg-[#F4F5F6] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Pending Management & Legal Approval Notice */}
          <div className="mb-8 flex items-start gap-3.5 border-s-4 border-[#C49A35] bg-white p-5 shadow-xs">
            <FileWarning aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" />
            <div>
              <h2 className="text-sm font-bold text-[#082840]">{dict.legal.pendingTitle}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#485563] sm:text-sm">
                {dict.legal.pendingDescription}
              </p>
            </div>
          </div>

          <div className="space-y-6 border border-[#DCE2E8] bg-white p-6 shadow-xs sm:p-10">
            {p.sections.map((section) => (
              <article key={section.heading} className="border-b border-[#DCE2E8] pb-6 last:border-b-0 last:pb-0">
                <h2 className="text-lg font-bold text-[#082840] sm:text-xl">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#485563] sm:text-base">
                  {section.body}
                </p>
              </article>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE2E8] pt-6 text-sm">
              <div className="flex items-center gap-2 text-[#485563]">
                <Scale aria-hidden="true" className="h-4 w-4 text-[#C49A35]" />
                <span>{dict.breadcrumbs.legal}</span>
              </div>
              <Link
                href={`/${lang}/legal/terms`}
                className="font-bold text-[#082840] underline decoration-[#C49A35] underline-offset-4 hover:text-[#C49A35]"
              >
                {dict.breadcrumbs.terms}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        locale={lang}
        eyebrow={dict.home.finalCta.eyebrow}
        title={dict.contact.hero.title}
        subtitle={dict.contact.hero.subtitle}
        primaryAction={{
          label: dict.common.contactUs,
          href: `/${lang}/contact`,
        }}
        secondaryAction={{
          label: dict.common.requestQuote,
          href: `/${lang}/request-quote`,
        }}
      />
    </div>
  );
}
