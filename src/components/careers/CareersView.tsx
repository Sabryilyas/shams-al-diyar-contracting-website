'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowDown,
  Award,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Layers,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { CareersApplicationForm } from '@/components/careers/CareersApplicationForm';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { CAREER_ROLE_CATEGORIES } from '@/data/corporate-content';
import { getDictionary, getLocalizedList, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale, VacancyItem } from '@/types';

export interface CareersViewProps {
  locale: Locale;
}

export function CareersView({ locale }: CareersViewProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const isAr = locale === 'ar';

  const openVacancies = state.vacancies.filter((v) => v.isOpen);

  const [selectedVacancyId, setSelectedVacancyId] = useState<string | undefined>(undefined);
  const [selectedVacancyTitle, setSelectedVacancyTitle] = useState<string | undefined>(undefined);
  const [selectedDepartment, setSelectedDepartment] = useState<string | undefined>(undefined);
  const [selectionTick, setSelectionTick] = useState(0);

  const scrollToForm = (vacancy?: VacancyItem, roleTitle?: string, dept?: string) => {
    if (vacancy) {
      setSelectedVacancyId(vacancy.id);
      setSelectedVacancyTitle(getLocalizedText(vacancy.title, locale));
      setSelectedDepartment(getLocalizedText(vacancy.department, locale));
    } else if (roleTitle) {
      setSelectedVacancyId(undefined);
      setSelectedVacancyTitle(roleTitle);
      setSelectedDepartment(dept);
    } else {
      setSelectedVacancyId(undefined);
      setSelectedVacancyTitle(isAr ? 'تقديم سيرة ذاتية عامة' : 'General CV Submission');
      setSelectedDepartment(undefined);
    }
    setSelectionTick((prev) => prev + 1);

    const el = document.getElementById('career-application-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const whyIcons = [Layers, Users, ShieldCheck];

  return (
    <div>
      <PageHero
        locale={locale}
        eyebrow={dict.careers.hero.eyebrow}
        title={dict.careers.hero.title}
        subtitle={dict.careers.hero.subtitle}
        backgroundImage={BRAND_ASSETS.heroConstructionSite}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.breadcrumbs.careers },
        ]}
      />

      {/* Section 1: Why Join Our Team */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={isAr ? 'لماذا تنضم إلينا' : 'WHY JOIN US'}
            title={dict.careers.whyJoin.title}
            subtitle={dict.careers.whyJoin.subtitle}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {dict.careers.whyJoin.items.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <article
                  key={item.title}
                  className="border border-[#DCE2E8] bg-[#F4F5F6]/50 p-6 transition-colors hover:border-[#082840]"
                >
                  <div className="flex h-11 w-11 items-center justify-center bg-[#082840] text-[#C49A35]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#082840]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#485563]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Our Working Environment */}
      <section className="border-y border-[#DCE2E8] bg-[#F4F5F6] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="border-s-4 border-[#C49A35] ps-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
                  {isAr ? 'ثقافة العمل في المواقع' : 'SITE & TEAM CULTURE'}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#082840] sm:text-3xl">
                  {dict.careers.environment.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#485563]">
                  {dict.careers.environment.description}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 border border-[#DCE2E8] bg-white px-4 py-3 text-xs font-semibold text-[#082840]">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
                  <span>
                    {isAr
                      ? 'إشراف ميداني مباشر وتنسيق واضح'
                      : 'Direct site supervision & clear coordination'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 border border-[#DCE2E8] bg-white px-4 py-3 text-xs font-semibold text-[#082840]">
                  <Award aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
                  <span>
                    {isAr
                      ? 'الالتزام بالسلامة المهنية وجودة التنفيذ'
                      : 'Disciplined HSE & workmanship standards'}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden border border-[#DCE2E8] bg-[#082840]">
                <Image
                  src={BRAND_ASSETS.qualityInspection}
                  alt={dict.careers.environment.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Available Positions (Live DemoStore Vacancies) */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={isAr ? 'الوظائف المتاحة حالياً' : 'OPENINGS'}
            title={dict.careers.vacancies.title}
          />

          {openVacancies.length === 0 ? (
            <div className="mt-8 border-2 border-dashed border-[#C49A35]/60 bg-[#F4F5F6] p-8 text-center sm:p-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#082840] text-[#C49A35]">
                <Briefcase aria-hidden="true" className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#082840]">
                {dict.careers.vacancies.emptyTitle}
              </h3>
              <p className="mt-2 text-lg font-semibold text-[#C49A35]">
                {dict.careers.vacancies.emptySubtitle}
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#485563]">
                {dict.careers.vacancies.emptyDescription}
              </p>
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="mt-6 inline-flex items-center gap-2 bg-[#082840] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
              >
                <span>{dict.careers.vacancies.emptySubtitle}</span>
                <ArrowDown aria-hidden="true" className="h-4 w-4 text-[#C49A35]" />
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-5">
              {openVacancies.map((vacancy) => {
                const title = getLocalizedText(vacancy.title, locale);
                const department = getLocalizedText(vacancy.department, locale);
                const location = getLocalizedText(vacancy.location, locale);
                const experience = getLocalizedText(vacancy.experienceRequired, locale);
                const summary = getLocalizedText(vacancy.summary, locale);
                const responsibilities = getLocalizedList(vacancy.responsibilities, locale);
                const requirements = getLocalizedList(vacancy.requirements, locale);

                return (
                  <article
                    key={vacancy.id}
                    className="border border-[#DCE2E8] bg-white p-6 shadow-xs transition-colors hover:border-[#082840] sm:p-8"
                  >
                    <div className="flex flex-col justify-between gap-4 border-b border-[#DCE2E8] pb-5 lg:flex-row lg:items-center">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="bg-[#082840] px-2.5 py-0.5 text-xs font-bold text-[#C49A35]">
                            {department}
                          </span>
                          <span className="border border-[#DCE2E8] bg-[#F4F5F6] px-2.5 py-0.5 text-xs font-semibold text-[#082840]">
                            {dict.careers.vacancies.employmentTypes[vacancy.employmentType]}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-xl font-bold text-[#082840]">{title}</h3>
                        <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#485563]">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[#C49A35]" />
                            {location}
                          </span>
                          <span>
                            <strong>{dict.careers.vacancies.experienceLabel}:</strong> {experience}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => scrollToForm(vacancy)}
                        className="inline-flex shrink-0 items-center justify-center bg-[#C49A35] px-5 py-3 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]"
                      >
                        {dict.careers.vacancies.applyButton}
                      </button>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#485563]">{summary}</p>

                    <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                      {responsibilities.length > 0 ? (
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                            {dict.careers.vacancies.responsibilitiesLabel}
                          </h4>
                          <ul className="mt-2 space-y-1.5 text-sm text-[#485563]">
                            {responsibilities.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C49A35]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {requirements.length > 0 ? (
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                            {dict.careers.vacancies.requirementsLabel}
                          </h4>
                          <ul className="mt-2 space-y-1.5 text-sm text-[#485563]">
                            {requirements.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#082840]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Section 4: Departments / Example Role Categories (Pending Management Approval) */}
      <section className="border-y border-[#DCE2E8] bg-[#F4F5F6] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3">
            <div>
              <span className="inline-flex items-center border border-[#C49A35] bg-[#C49A35]/15 px-3 py-1 text-xs font-bold text-[#082840]">
                {dict.careers.roleCategories.badge}
              </span>
            </div>
            <SectionHeading
              title={dict.careers.roleCategories.title}
              subtitle={dict.careers.roleCategories.subtitle}
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAREER_ROLE_CATEGORIES.map((role) => {
              const title = getLocalizedText(role.title, locale);
              const dept = getLocalizedText(role.department, locale);
              const statusLabel = getLocalizedText(role.statusLabel, locale);
              const summary = getLocalizedText(role.summary, locale);

              return (
                <article
                  key={role.id}
                  className="flex flex-col justify-between border border-[#DCE2E8] bg-white p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C49A35]">
                        {dept}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-[#082840]">{title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#485563]">{summary}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#DCE2E8] pt-3">
                    <span className="text-[11px] font-semibold text-[#485563]">{statusLabel}</span>
                    <button
                      type="button"
                      onClick={() =>
                        scrollToForm(
                          undefined,
                          isAr ? `سيرة ذاتية عامة — ${title}` : `General CV — ${title}`,
                          dept
                        )
                      }
                      className="shrink-0 text-xs font-bold text-[#082840] underline decoration-[#C49A35] underline-offset-4 hover:text-[#C49A35]"
                    >
                      {isAr ? 'إرسال السيرة الذاتية' : 'Submit CV'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Recruitment Process */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={isAr ? 'آلية التوظيف' : 'HOW WE RECRUIT'}
            title={dict.careers.recruitmentProcess.title}
          />

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.careers.recruitmentProcess.steps.map((step) => (
              <div
                key={step.step}
                className="border border-[#DCE2E8] bg-[#F4F5F6]/50 p-6"
              >
                <span className="tabular-nums text-2xl font-extrabold text-[#C49A35]">
                  {step.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#082840]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#485563]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Interactive Online Job Application / General CV Form */}
      <section
        id="career-application-form"
        className="scroll-mt-24 border-t border-[#DCE2E8] bg-[#F4F5F6] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#082840] text-[#C49A35]">
              <ClipboardList aria-hidden="true" className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#082840] sm:text-3xl">
                {dict.careers.form.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#485563] sm:text-base">
                {dict.careers.form.subtitle}
              </p>
            </div>
          </div>

          <CareersApplicationForm
            locale={locale}
            selectedVacancyId={selectedVacancyId}
            selectedVacancyTitle={selectedVacancyTitle}
            selectedDepartment={selectedDepartment}
            selectionTick={selectionTick}
          />
        </div>
      </section>
    </div>
  );
}
