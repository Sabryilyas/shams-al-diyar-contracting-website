'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  FolderKanban,
  ShieldCheck,
} from 'lucide-react';
import { CTASection } from '@/components/shared/CTASection';
import { IconByName } from '@/components/shared/IconByName';
import { PageHero } from '@/components/shared/PageHero';
import { ProjectCard } from '@/components/shared/ProjectCard';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ServiceCard } from '@/components/shared/ServiceCard';
import { SERVICE_DETAIL_EXTRAS, type ServiceDetailExtra } from '@/data/corporate-content';
import { getDictionary, getLocalizedList, getLocalizedText } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale, ServiceItem } from '@/types';

export interface ServiceDetailViewProps {
  locale: Locale;
  slug: string;
}

const DEFAULT_EXTRAS: ServiceDetailExtra = {
  processSteps: [
    {
      step: '01',
      title: { en: 'Site Assessment', ar: 'معاينة الموقع' },
      description: {
        en: 'Review drawings, site access, and property requirements.',
        ar: 'مراجعة المخططات وإمكانية الوصول ومتطلبات العقار.',
      },
    },
    {
      step: '02',
      title: { en: 'Scope & Specification', ar: 'تحديد النطاق والمواصفات' },
      description: {
        en: 'Define clear deliverables, materials, and sequencing.',
        ar: 'تحديد البنود والمواد وتسلسل التنفيذ بوضوح.',
      },
    },
    {
      step: '03',
      title: { en: 'Coordinated Execution', ar: 'التنفيذ المنسق' },
      description: {
        en: 'Execute under site supervision with stage quality checks.',
        ar: 'التنفيذ تحت إشراف ميداني مع الفحص المرحلي للجودة.',
      },
    },
    {
      step: '04',
      title: { en: 'Final Review & Handover', ar: 'المراجعة والتسليم' },
      description: {
        en: 'Complete final checks, clean the area, and hand over.',
        ar: 'إجراء الفحص النهائي وتنظيف الموقع والتسليم.',
      },
    },
  ],
  safetyNotes: {
    en: [
      'Mandatory PPE and organized material staging',
      'Protection of adjacent property surfaces',
      'Daily cleanup and safe waste disposal',
    ],
    ar: [
      'الالتزام بمعدات الحماية الشخصية وتنظيم الموقع',
      'حماية الأسطح والتشطيبات المجاورة',
      'التنظيف اليومي والتخلص الآمن من المخلفات',
    ],
  },
  faqs: [],
  relatedSlugs: [],
};

export function ServiceDetailView({ locale, slug }: ServiceDetailViewProps) {
  const dict = getDictionary(locale);
  const { state, isHydrated, publishedServices } = useDemoStore();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const service: ServiceItem | undefined = useMemo(
    () => state.services.find((item) => item.slug === slug),
    [state.services, slug]
  );

  const extras: ServiceDetailExtra = SERVICE_DETAIL_EXTRAS[slug] ?? DEFAULT_EXTRAS;

  const relatedProjects = useMemo(() => {
    if (!service || state.projects.length === 0) return [];
    const keyword = service.slug.split('-')[0].toLowerCase();
    const matched = state.projects.filter((project) => {
      const haystack = [
        project.category.en,
        project.category.ar,
        project.summary.en,
        project.summary.ar,
        ...project.scope.en,
        ...project.scope.ar,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(keyword);
    });
    return matched.length > 0 ? matched.slice(0, 3) : [];
  }, [service, state.projects]);

  const relatedServices = useMemo(() => {
    if (!service) return [];
    const fromExtras = extras.relatedSlugs
      .map((relSlug) => state.services.find((s) => s.slug === relSlug))
      .filter((s): s is ServiceItem => Boolean(s && s.slug !== service.slug));

    if (fromExtras.length > 0) return fromExtras.slice(0, 3);
    return publishedServices.filter((s) => s.slug !== service.slug).slice(0, 3);
  }, [extras.relatedSlugs, publishedServices, service, state.services]);

  if (!service) {
    return (
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="border border-[#DCE2E8] bg-[#F4F5F6] p-10">
            <h1 className="text-2xl font-bold text-[#082840]">
              {isHydrated ? dict.services.hero.title : dict.common.submitting}
            </h1>
            <p className="mt-3 text-sm text-[#485563]">
              {dict.services.hero.subtitle}
            </p>
            <div className="mt-6">
              <Link
                href={`/${locale}/services`}
                className="inline-flex items-center gap-2 bg-[#082840] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
              >
                <ArrowLeft aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
                <span>{dict.common.backToServices}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const title = getLocalizedText(service.title, locale);
  const category = getLocalizedText(service.category, locale);
  const shortDescription = getLocalizedText(service.shortDescription, locale);
  const fullDescription = getLocalizedText(service.fullDescription, locale);
  const deliverables = getLocalizedList(service.deliverables, locale);
  const specifications = getLocalizedList(service.specifications, locale);
  const safetyNotes = getLocalizedList(extras.safetyNotes, locale);
  const isPending = service.status === 'pending_approval';

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={category}
        title={title}
        subtitle={shortDescription}
        backgroundImage={service.image}
        badge={isPending ? dict.common.pendingApprovalBadge : dict.common.publishedBadge}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.breadcrumbs.services, href: `/${locale}/services` },
          { label: title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/${locale}/request-quote?service=${encodeURIComponent(service.slug)}`}
            className="inline-flex items-center gap-2 bg-[#C49A35] px-6 py-3 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]"
          >
            <span>{dict.services.detail.ctaButton}</span>
            <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
          </Link>
          <Link
            href={`/${locale}/services`}
            className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C49A35] hover:text-[#C49A35]"
          >
            <ArrowLeft aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
            <span>{dict.common.backToServices}</span>
          </Link>
        </div>
      </PageHero>

      {/* Pending Management Approval Banner (when a pending_approval slug is visited) */}
      {isPending ? (
        <section className="border-b border-[#C49A35]/60 bg-[#C49A35]/15 py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              role="alert"
              className="flex flex-col gap-3 border-s-4 border-s-[#C49A35] bg-white p-5 shadow-xs sm:flex-row sm:items-start"
            >
              <AlertTriangle
                aria-hidden="true"
                className="mt-0.5 h-6 w-6 shrink-0 text-[#C49A35]"
              />
              <div>
                <h2 className="text-base font-bold text-[#082840]">
                  {dict.services.detail.pendingBannerTitle}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#485563]">
                  {dict.services.detail.pendingBannerDescription}
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Introduction, Photo & Main Capabilities / Deliverables */}
      <section className="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Overview & Capabilities */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
                  <IconByName name={service.iconName} className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
                  {dict.services.detail.overviewLabel}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-[#082840] sm:text-3xl">{title}</h2>
              <p className="mt-4 text-base leading-relaxed text-[#485563] sm:text-lg">
                {fullDescription}
              </p>

              {/* Deliverables / Scope */}
              {deliverables.length > 0 ? (
                <div className="mt-8 border border-[#DCE2E8] bg-[#F4F5F6] p-6 sm:p-7">
                  <h3 className="text-lg font-bold text-[#082840]">
                    {dict.services.detail.capabilitiesLabel}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#485563]">
                    {dict.services.detail.deliverablesLabel}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {deliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 border border-[#DCE2E8] bg-white p-3.5 text-sm text-[#082840]"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {specifications.length > 0 ? (
                    <div className="mt-5 border-t border-[#DCE2E8] pt-4">
                      <ul className="space-y-2 text-sm text-[#485563]">
                        {specifications.map((spec, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C49A35]"
                            />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* Illustrative Photo + Quality & Safety Sidebar */}
            <div className="space-y-6 lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -end-3 h-full w-full border-2 border-[#C49A35]"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DCE2E8] bg-[#061B2C]">
                  <Image
                    src={service.image}
                    alt={title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {safetyNotes.length > 0 ? (
                <div className="border border-[#DCE2E8] border-s-4 border-s-[#082840] bg-[#F4F5F6] p-6">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck aria-hidden="true" className="h-5 w-5 text-[#C49A35]" />
                    <h3 className="text-base font-bold text-[#082840]">
                      {dict.services.detail.safetyLabel}
                    </h3>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#485563]">
                    {safetyNotes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section className="border-b border-[#DCE2E8] bg-[#F4F5F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={category}
            title={dict.services.detail.processLabel}
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {extras.processSteps.map((step) => (
              <article
                key={step.step}
                className="flex flex-col border border-[#DCE2E8] bg-white p-6"
              >
                <span className="tabular-nums inline-flex w-fit bg-[#082840] px-2.5 py-1 text-xs font-bold text-[#C49A35]">
                  {step.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#082840]">
                  {getLocalizedText(step.title, locale)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#485563]">
                  {getLocalizedText(step.description, locale)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Verified Projects */}
      <section className="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.projects.hero.eyebrow}
            title={dict.services.detail.relatedProjectsLabel}
          />

          {relatedProjects.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-start justify-between gap-5 border border-[#DCE2E8] bg-[#F4F5F6] p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#C49A35]/60 bg-white text-[#082840]">
                  <FolderKanban aria-hidden="true" className="h-5 w-5 text-[#C49A35]" />
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-[#485563]">
                  {dict.services.detail.noRelatedProjects}
                </p>
              </div>
              <Link
                href={`/${locale}/request-quote?service=${encodeURIComponent(service.slug)}`}
                className="inline-flex shrink-0 items-center gap-2 bg-[#082840] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
              >
                <span>{dict.services.overview.requestQuote}</span>
                <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Service FAQs */}
      {extras.faqs.length > 0 ? (
        <section className="border-b border-[#DCE2E8] bg-[#F4F5F6] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={title}
              title={dict.services.detail.faqsLabel}
            />

            <div className="mt-8 space-y-3">
              {extras.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="border border-[#DCE2E8] bg-white">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-base font-bold text-[#082840] transition-colors hover:bg-[#F4F5F6]"
                    >
                      <span>{getLocalizedText(faq.question, locale)}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-[#C49A35] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen ? (
                      <div className="border-t border-[#DCE2E8] px-5 py-4 text-sm leading-relaxed text-[#485563]">
                        {getLocalizedText(faq.answer, locale)}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related Services */}
      {relatedServices.length > 0 ? (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={dict.services.hero.eyebrow}
              title={dict.services.detail.relatedServicesLabel}
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((rel) => (
                <ServiceCard
                  key={rel.id}
                  service={rel}
                  locale={locale}
                  showStatusBadge={rel.status === 'pending_approval'}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CTASection
        locale={locale}
        eyebrow={title}
        title={dict.services.detail.ctaTitle}
        subtitle={dict.services.detail.ctaSubtitle}
        primaryAction={{
          label: dict.services.detail.ctaButton,
          href: `/${locale}/request-quote?service=${encodeURIComponent(service.slug)}`,
        }}
        secondaryAction={{
          label: dict.common.contactUs,
          href: `/${locale}/contact`,
        }}
      />
    </>
  );
}
