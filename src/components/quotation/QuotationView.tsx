'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ChevronDown,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { QuotationForm } from '@/components/quotation/QuotationForm';
import { PageHero } from '@/components/shared/PageHero';
import { GENERAL_FAQS } from '@/data/corporate-content';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS, COMPANY_FACTS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface QuotationViewProps {
  locale: Locale;
}

function QuotationFormWithSearchParams({ locale }: { locale: Locale }) {
  const searchParams = useSearchParams();
  const initialServiceSlug = searchParams.get('service') ?? undefined;
  return <QuotationForm locale={locale} initialServiceSlug={initialServiceSlug} />;
}

export function QuotationView({ locale }: QuotationViewProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const phone = state.siteSettings.phone || COMPANY_FACTS.phoneDisplay;
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, '')}`;
  const whatsappUrl = state.siteSettings.whatsappUrl || COMPANY_FACTS.whatsappUrl;
  const email = state.siteSettings.email || COMPANY_FACTS.email;
  const address = getLocalizedText(state.siteSettings.address, locale, COMPANY_FACTS.addressEn);

  return (
    <div>
      <PageHero
        locale={locale}
        eyebrow={dict.quotation.hero.eyebrow}
        title={dict.quotation.hero.title}
        subtitle={dict.quotation.hero.subtitle}
        backgroundImage={BRAND_ASSETS.aboutArchitecture}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.breadcrumbs.requestQuote },
        ]}
      />

      <section className="bg-[#F4F5F6] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Main Quotation Form */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="border border-[#DCE2E8] bg-white p-8 text-sm text-[#485563]">
                    Loading quotation form...
                  </div>
                }
              >
                <QuotationFormWithSearchParams locale={locale} />
              </Suspense>
            </div>

            {/* Direct Alternatives & FAQs Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#082840] bg-[#082840] p-6 text-white">
                <div className="h-1 w-12 bg-[#C49A35]" />
                <h2 className="mt-4 text-xl font-bold text-white">
                  {dict.quotation.sidebar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {dict.quotation.sidebar.subtitle}
                </p>

                <div className="mt-6 space-y-4">
                  <a
                    href={phoneHref}
                    className="flex items-start gap-3 border border-white/15 bg-[#061B2C]/60 p-3.5 transition-colors hover:border-[#C49A35]"
                  >
                    <Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#C49A35]">
                        {dict.quotation.sidebar.callLabel}
                      </p>
                      <p dir="ltr" className="mt-0.5 text-sm font-bold text-white text-start">
                        {phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 border border-white/15 bg-[#061B2C]/60 p-3.5 transition-colors hover:border-[#25D366]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={BRAND_ASSETS.whatsappLogo}
                      alt="WhatsApp"
                      className="mt-0.5 h-5 w-5 shrink-0 rounded-full object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#C49A35]">
                        {dict.quotation.sidebar.whatsappLabel}
                      </p>
                      <p dir="ltr" className="mt-0.5 text-sm font-bold text-white text-start">
                        {phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${email}`}
                    className="flex items-start gap-3 border border-white/15 bg-[#061B2C]/60 p-3.5 transition-colors hover:border-[#C49A35]"
                  >
                    <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#C49A35]">
                        {dict.quotation.sidebar.emailLabel}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-bold text-white">{email}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 border border-white/15 bg-[#061B2C]/60 p-3.5">
                    <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#C49A35]">
                        {dict.quotation.sidebar.addressLabel}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-200">{address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quotation FAQs */}
              <div className="border border-[#DCE2E8] bg-white p-6">
                <h2 className="text-base font-bold text-[#082840]">
                  {dict.quotation.sidebar.faqsTitle}
                </h2>
                <div className="mt-4 divide-y divide-[#DCE2E8]">
                  {GENERAL_FAQS.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question.en} className="py-3 first:pt-0 last:pb-0">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="flex w-full items-start justify-between gap-2 text-start text-xs font-bold text-[#082840] hover:text-[#C49A35]"
                        >
                          <span>{getLocalizedText(faq.question, locale)}</span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-4 w-4 shrink-0 transition-transform ${
                              isOpen ? 'rotate-180 text-[#C49A35]' : ''
                            }`}
                          />
                        </button>
                        {isOpen ? (
                          <p className="mt-2 text-xs leading-relaxed text-[#485563]">
                            {getLocalizedText(faq.answer, locale)}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
