'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { CTASection } from '@/components/shared/CTASection';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { PROJECT_APPROACH_STEPS } from '@/data/corporate-content';
import { getDictionary, getLocalizedList, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS, COMPANY_FACTS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface AboutViewProps {
  locale: Locale;
}

export function AboutView({ locale }: AboutViewProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const overrides = state.siteSettings.contentOverrides;

  const storyLead = overrides?.aboutStory
    ? getLocalizedText(overrides.aboutStory, locale)
    : dict.about.story.paragraph1;

  const missionText = overrides?.mission
    ? getLocalizedText(overrides.mission, locale)
    : dict.about.missionVision.missionText;

  const visionText = overrides?.vision
    ? getLocalizedText(overrides.vision, locale)
    : dict.about.missionVision.visionText;

  const ownerName = state.siteSettings.ownerName || dict.about.leadership.ownerName;

  const keyFacts = [
    {
      label: dict.home.companyIntro.facts.sriLankaLabel,
      value: dict.home.companyIntro.facts.sriLankaValue,
    },
    {
      label: dict.home.companyIntro.facts.qatarLabel,
      value: dict.home.companyIntro.facts.qatarValue,
    },
    {
      label: dict.home.companyIntro.facts.leadershipLabel,
      value: ownerName,
    },
    {
      label: dict.home.companyIntro.facts.locationLabel,
      value: getLocalizedText(state.siteSettings.cityCountry, locale) || dict.common.dohaQatar,
    },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={dict.about.hero.eyebrow}
        title={dict.about.hero.title}
        subtitle={dict.about.hero.subtitle}
        backgroundImage={BRAND_ASSETS.aboutArchitecture}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.breadcrumbs.about },
        ]}
      />

      {/* Company Overview & Story */}
      <section className="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={dict.about.story.eyebrow}
                title={dict.about.story.title}
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#485563]">
                <p className="text-lg font-medium text-[#082840]">{storyLead}</p>
                <p>{dict.about.story.paragraph2}</p>
                <p>{dict.about.story.paragraph3}</p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {keyFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3.5"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#485563]">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#082840]">{fact.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -end-3 h-full w-full border-2 border-[#C49A35]"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DCE2E8] bg-[#061B2C]">
                  <Image
                    src={BRAND_ASSETS.aboutArchitecture}
                    alt={dict.about.story.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="mt-8 border border-[#DCE2E8] bg-[#082840] p-6 text-white">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden border border-[#C49A35]/50 bg-white">
                    <Image
                      src={BRAND_ASSETS.logo}
                      alt={getLocalizedText(state.siteSettings.companyName, locale)}
                      fill
                      sizes="48px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      {getLocalizedText(state.siteSettings.companyName, locale)}
                    </p>
                    <p className="text-xs font-semibold tracking-wider text-[#C49A35]">
                      {getLocalizedText(state.siteSettings.slogan, locale)}
                    </p>
                  </div>
                </div>
                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-200">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" />
                  <span>
                    {getLocalizedText(state.siteSettings.address, locale) ||
                      (locale === 'ar' ? COMPANY_FACTS.addressAr : COMPANY_FACTS.addressEn)}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Mission & Vision */}
      <section className="border-b border-[#DCE2E8] bg-[#F4F5F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.about.missionVision.eyebrow}
            title={dict.about.missionVision.title}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="border border-[#DCE2E8] border-t-4 border-t-[#082840] bg-white p-7 sm:p-9">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center bg-[#082840] text-[#C49A35]">
                <Building2 aria-hidden="true" className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-[#082840]">
                {dict.about.missionVision.missionTitle}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#485563] sm:text-lg">
                {missionText}
              </p>
            </article>

            <article className="border border-[#DCE2E8] border-t-4 border-t-[#C49A35] bg-white p-7 sm:p-9">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center bg-[#C49A35]/15 text-[#082840]">
                <Award aria-hidden="true" className="h-5 w-5 text-[#C49A35]" />
              </div>
              <h3 className="text-xl font-bold text-[#082840]">
                {dict.about.missionVision.visionTitle}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#485563] sm:text-lg">
                {visionText}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Sri Lanka Roots (2004) & Qatar Establishment (2026) Timeline */}
      <section className="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.about.timeline.eyebrow}
            title={dict.about.timeline.title}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {dict.about.timeline.milestones.map((milestone, idx) => (
              <article
                key={milestone.year}
                className="relative flex flex-col border border-[#DCE2E8] bg-[#F4F5F6] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#DCE2E8] pb-4">
                  <span className="tabular-nums bg-[#082840] px-3 py-1 text-sm font-bold text-[#C49A35]">
                    {milestone.year}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#485563]">
                    {milestone.location}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-block text-xs font-bold uppercase tracking-widest text-[#C49A35]"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-1 text-lg font-bold text-[#082840]">{milestone.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#485563]">
                  {milestone.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership — Owner Only (No Invented Team Members) */}
      <section className="border-b border-[#DCE2E8] bg-[#061B2C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={dict.about.leadership.eyebrow}
                title={dict.about.leadership.title}
                theme="dark"
              />
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {dict.about.leadership.managementNote}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-white/15 border-s-4 border-s-[#C49A35] bg-[#082840] p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#C49A35]/50 bg-[#061B2C] text-[#C49A35]">
                      <UserCheck aria-hidden="true" className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{ownerName}</h3>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#C49A35]">
                        {dict.about.leadership.ownerRole}
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums border border-white/20 bg-[#061B2C] px-3 py-1 text-xs font-semibold text-slate-200">
                    {COMPANY_FACTS.sriLankaRootsYear} → {COMPANY_FACTS.qatarEstablishedYear}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {dict.about.leadership.ownerBio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.about.values.eyebrow}
            title={dict.about.values.title}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.about.values.items.map((item, idx) => (
              <article
                key={item.title}
                className="flex flex-col border border-[#DCE2E8] bg-[#F4F5F6] p-6"
              >
                <span className="tabular-nums text-xs font-bold uppercase tracking-widest text-[#C49A35]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#082840]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#485563]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Safety Approach + 5-Step Working Process */}
      <section className="border-b border-[#DCE2E8] bg-[#F4F5F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Quality & Safety Summary */}
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={dict.home.qualitySafety.eyebrow}
                title={dict.home.qualitySafety.headline}
                subtitle={dict.home.qualitySafety.subheadline}
              />

              <ul className="mt-6 space-y-3">
                {dict.home.qualitySafety.highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#485563]">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Link
                  href={`/${locale}/quality-safety`}
                  className="inline-flex items-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
                >
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#C49A35]" />
                  <span>{dict.home.qualitySafety.cta}</span>
                  <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>

            {/* 5-Step Working Process */}
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={dict.home.approach.eyebrow}
                title={dict.home.approach.headline}
                subtitle={dict.home.approach.subheadline}
              />

              <div className="mt-6 space-y-3.5">
                {PROJECT_APPROACH_STEPS.map((step) => {
                  const deliverables = getLocalizedList(step.deliverables, locale);
                  return (
                    <article
                      key={step.slug}
                      className="border border-[#DCE2E8] bg-white p-5 transition-colors hover:border-[#082840]"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="tabular-nums bg-[#082840] px-2.5 py-1 text-xs font-bold text-[#C49A35]">
                          {step.stepNumber}
                        </span>
                        <h3 className="text-base font-bold text-[#082840]">
                          {getLocalizedText(step.title, locale)}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#485563]">
                        {getLocalizedText(step.summary, locale)}
                      </p>
                      {deliverables.length > 0 ? (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {deliverables.map((deliv, i) => (
                            <span
                              key={i}
                              className="border border-[#DCE2E8] bg-[#F4F5F6] px-2.5 py-0.5 text-xs font-medium text-[#082840]"
                            >
                              {deliv}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Licenses & Certifications — Management-Ready Placeholders */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.about.licenses.eyebrow}
            title={dict.about.licenses.title}
            subtitle={dict.about.licenses.subtitle}
          />

          <div
            role="note"
            className="mt-6 flex items-start gap-3 border border-[#C49A35]/60 bg-[#C49A35]/10 p-4 text-sm text-[#082840]"
          >
            <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" />
            <p className="leading-relaxed">{dict.about.licenses.statusNote}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {dict.about.licenses.items.map((item) => (
              <article
                key={item.title}
                className="flex flex-col border border-dashed border-[#DCE2E8] bg-[#F4F5F6] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <FileText aria-hidden="true" className="h-5 w-5 text-[#082840]" />
                  <span className="border border-[#C49A35]/50 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#082840]">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#082840]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#485563]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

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
      />
    </>
  );
}
