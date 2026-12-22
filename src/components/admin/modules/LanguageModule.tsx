'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, CheckCircle2, ExternalLink, Globe, Loader2 } from 'lucide-react';
import type { AdminModuleId } from '@/components/admin/admin-types';
import { ModuleHeader, SaveToast, StatusBadge } from '@/components/admin/AdminFormControls';
import { getDictionary } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale, LocalizedText } from '@/types';

interface CompletenessRow {
  entity: string;
  moduleId: AdminModuleId;
  totalFields: number;
  enComplete: number;
  arComplete: number;
  missingDetails: string[];
}

function isFilled(text?: LocalizedText): { en: boolean; ar: boolean } {
  return {
    en: Boolean(text?.en && text.en.trim().length > 0),
    ar: Boolean(text?.ar && text.ar.trim().length > 0),
  };
}

export function LanguageModule({
  onNavigate,
}: {
  onNavigate: (moduleId: AdminModuleId) => void;
}) {
  const { state, setLocale, updateSiteSettings } = useDemoStore();
  const [isSavingDefault, setIsSavingDefault] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);
  const activeDict = getDictionary(state.locale);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSetDefaultLocale = async (loc: Locale) => {
    setIsSavingDefault(true);
    try {
      await updateSiteSettings({ defaultLocale: loc });
      showToast(`Default initial website language updated to ${loc === 'en' ? 'English' : 'Arabic'}.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update default language.', 'error');
    } finally {
      setIsSavingDefault(false);
    }
  };

  const buildCompletenessAudit = (): CompletenessRow[] => {
    // 1. Services
    let srvTotal = 0;
    let srvEn = 0;
    let srvAr = 0;
    const srvMissing: string[] = [];
    for (const s of state.services) {
      for (const [label, field] of [
        ['title', s.title],
        ['shortDescription', s.shortDescription],
        ['fullDescription', s.fullDescription],
        ['category', s.category],
      ] as const) {
        srvTotal += 1;
        const f = isFilled(field);
        if (f.en) srvEn += 1;
        else srvMissing.push(`${s.slug} (${label} EN)`);
        if (f.ar) srvAr += 1;
        else srvMissing.push(`${s.slug} (${label} AR)`);
      }
    }

    // 2. Projects
    let prjTotal = 0;
    let prjEn = 0;
    let prjAr = 0;
    const prjMissing: string[] = [];
    for (const p of state.projects) {
      for (const [label, field] of [
        ['title', p.title],
        ['category', p.category],
        ['location', p.location],
        ['summary', p.summary],
      ] as const) {
        prjTotal += 1;
        const f = isFilled(field);
        if (f.en) prjEn += 1;
        else prjMissing.push(`${p.slug} (${label} EN)`);
        if (f.ar) prjAr += 1;
        else prjMissing.push(`${p.slug} (${label} AR)`);
      }
    }

    // 3. Industries
    let indTotal = 0;
    let indEn = 0;
    let indAr = 0;
    for (const ind of state.industries) {
      for (const field of [ind.title, ind.description]) {
        indTotal += 1;
        const f = isFilled(field);
        if (f.en) indEn += 1;
        if (f.ar) indAr += 1;
      }
    }

    // 4. Vacancies
    let vacTotal = 0;
    let vacEn = 0;
    let vacAr = 0;
    const vacMissing: string[] = [];
    for (const v of state.vacancies) {
      for (const [label, field] of [
        ['title', v.title],
        ['department', v.department],
        ['location', v.location],
        ['summary', v.summary],
      ] as const) {
        vacTotal += 1;
        const f = isFilled(field);
        if (f.en) vacEn += 1;
        else vacMissing.push(`${v.slug} (${label} EN)`);
        if (f.ar) vacAr += 1;
        else vacMissing.push(`${v.slug} (${label} AR)`);
      }
    }

    // 5. Banners
    let bnrTotal = 0;
    let bnrEn = 0;
    let bnrAr = 0;
    const bnrMissing: string[] = [];
    for (const b of state.banners) {
      bnrTotal += 1;
      const t = isFilled(b.title);
      if (t.en) bnrEn += 1;
      else bnrMissing.push(`${b.id} (title EN)`);
      if (t.ar) bnrAr += 1;
      else bnrMissing.push(`${b.id} (title AR)`);
    }

    // 6. Site & SEO Settings
    const siteFields: [string, LocalizedText | undefined][] = [
      ['companyName', state.siteSettings.companyName],
      ['slogan', state.siteSettings.slogan],
      ['address', state.siteSettings.address],
      ['cityCountry', state.siteSettings.cityCountry],
      ['seo.defaultTitle', state.seoSettings.defaultTitle],
      ['seo.defaultDescription', state.seoSettings.defaultDescription],
    ];
    let cfgTotal = siteFields.length;
    let cfgEn = 0;
    let cfgAr = 0;
    const cfgMissing: string[] = [];
    for (const [name, field] of siteFields) {
      const f = isFilled(field);
      if (f.en) cfgEn += 1;
      else cfgMissing.push(`${name} (EN)`);
      if (f.ar) cfgAr += 1;
      else cfgMissing.push(`${name} (AR)`);
    }
    if (
      state.siteSettings.workingHours &&
      (state.siteSettings.workingHours.en?.trim() || state.siteSettings.workingHours.ar?.trim())
    ) {
      cfgTotal += 1;
      const wh = isFilled(state.siteSettings.workingHours);
      if (wh.en) cfgEn += 1;
      else cfgMissing.push('workingHours (EN)');
      if (wh.ar) cfgAr += 1;
      else cfgMissing.push('workingHours (AR)');
    }

    return [
      {
        entity: `Services (${state.services.length})`,
        moduleId: 'services',
        totalFields: srvTotal,
        enComplete: srvEn,
        arComplete: srvAr,
        missingDetails: srvMissing,
      },
      {
        entity: `Projects (${state.projects.length})`,
        moduleId: 'projects',
        totalFields: prjTotal,
        enComplete: prjEn,
        arComplete: prjAr,
        missingDetails: prjMissing,
      },
      {
        entity: `Industries (${state.industries.length})`,
        moduleId: 'overview',
        totalFields: indTotal,
        enComplete: indEn,
        arComplete: indAr,
        missingDetails: [],
      },
      {
        entity: `Vacancies (${state.vacancies.length})`,
        moduleId: 'vacancies',
        totalFields: vacTotal,
        enComplete: vacEn,
        arComplete: vacAr,
        missingDetails: vacMissing,
      },
      {
        entity: `Banners (${state.banners.length})`,
        moduleId: 'banners',
        totalFields: bnrTotal,
        enComplete: bnrEn,
        arComplete: bnrAr,
        missingDetails: bnrMissing,
      },
      {
        entity: 'Site & SEO Metadata',
        moduleId: 'seo',
        totalFields: cfgTotal,
        enComplete: cfgEn,
        arComplete: cfgAr,
        missingDetails: cfgMissing,
      },
    ];
  };

  const rows = buildCompletenessAudit();

  return (
    <div>
      <ModuleHeader
        title="Language Management (EN / AR)"
        description="Switch active preview locale, configure default site language, and inspect bilingual completeness across all entities."
        badge={
          <StatusBadge
            label={`Active Preview: ${state.locale === 'ar' ? 'Arabic (RTL)' : 'English (LTR)'}`}
            tone="navy"
          />
        }
      />

      <SaveToast message={toast?.message ?? null} tone={toast?.tone ?? 'success'} />

      {/* Active Locale Switcher & Default Language */}
      <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-sm border border-[#DCE2E8] bg-white p-5">
          <div className="flex items-center gap-2 text-[#082840]">
            <Globe className="h-5 w-5 text-[#C49A35]" />
            <h2 className="text-base font-bold">Live Locale Preview Switcher</h2>
          </div>
          <p className="mt-1 text-xs text-[#485563]">
            Switches the preview locale immediately and renders live translated UI copy below.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`rounded-sm border px-4 py-2 text-xs font-semibold transition-colors ${
                state.locale === 'en'
                  ? 'border-[#082840] bg-[#082840] text-white'
                  : 'border-[#DCE2E8] bg-[#F4F5F6] text-[#082840]'
              }`}
            >
              English (EN — LTR)
            </button>
            <button
              type="button"
              onClick={() => setLocale('ar')}
              className={`rounded-sm border px-4 py-2 text-xs font-semibold transition-colors ${
                state.locale === 'ar'
                  ? 'border-[#082840] bg-[#082840] text-white'
                  : 'border-[#DCE2E8] bg-[#F4F5F6] text-[#082840]'
              }`}
            >
              العربية (AR — RTL)
            </button>
            <Link
              href={`/${state.locale}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#082840] underline hover:text-[#C49A35]"
            >
              <span>Open /{state.locale}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 border-t border-[#F4F5F6] pt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
              Default Initial Locale
            </label>
            <div className="flex items-center gap-2">
              {(['en', 'ar'] as const).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  disabled={isSavingDefault}
                  onClick={() => void handleSetDefaultLocale(loc)}
                  className={`rounded-sm border px-3 py-1.5 text-xs font-semibold disabled:opacity-60 ${
                    state.siteSettings.defaultLocale === loc
                      ? 'border-[#C49A35] bg-[#C49A35]/15 text-[#082840]'
                      : 'border-[#DCE2E8] bg-white text-[#485563]'
                  }`}
                >
                  {loc === 'en' ? 'English Default' : 'Arabic Default'}
                </button>
              ))}
              {isSavingDefault ? <Loader2 className="h-4 w-4 animate-spin text-[#082840]" /> : null}
            </div>
          </div>
        </div>

        {/* Live Bilingual Preview Card */}
        <div
          dir={state.locale === 'ar' ? 'rtl' : 'ltr'}
          className="rounded-sm border border-[#DCE2E8] bg-[#082840] p-5 text-white"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#C49A35]">
            {state.locale === 'ar' ? 'معاينة حية للغة العربية (RTL)' : 'LIVE ENGLISH PREVIEW (LTR)'}
          </p>
          <h3 className="mt-2 text-lg font-bold text-white">
            {state.siteSettings.contentOverrides?.heroHeadline?.[state.locale] ||
              activeDict.home.hero.headline}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-white/80">
            {state.siteSettings.contentOverrides?.heroSubheadline?.[state.locale] ||
              activeDict.home.hero.subheadline}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
            <span className="rounded-sm bg-[#C49A35] px-2.5 py-1 font-semibold text-[#061B2C]">
              {activeDict.home.hero.primaryCta}
            </span>
            <span className="rounded-sm border border-white/25 px-2.5 py-1 font-semibold text-white">
              {activeDict.home.hero.secondaryCta}
            </span>
          </div>
        </div>
      </section>

      {/* Bilingual Completeness Audit */}
      <section className="overflow-hidden rounded-sm border border-[#DCE2E8] bg-white">
        <div className="border-b border-[#DCE2E8] px-5 py-4">
          <h2 className="text-base font-bold text-[#082840]">Bilingual Completeness Audit</h2>
          <p className="text-xs text-[#485563]">
            Checks live PostgreSQL CMS entities for complete English (EN) and Arabic (AR) copy.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCE2E8] bg-[#F4F5F6] text-[11px] font-bold uppercase tracking-wider text-[#082840]">
                <th className="px-4 py-3">Entity Group</th>
                <th className="px-4 py-3">English (EN)</th>
                <th className="px-4 py-3">Arabic (AR)</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE2E8]">
              {rows.map((row) => {
                const enPct =
                  row.totalFields === 0 ? 100 : Math.round((row.enComplete / row.totalFields) * 100);
                const arPct =
                  row.totalFields === 0 ? 100 : Math.round((row.arComplete / row.totalFields) * 100);
                const isComplete = row.missingDetails.length === 0;
                return (
                  <tr key={row.entity} className="hover:bg-[#F4F5F6]/50">
                    <td className="px-4 py-3 font-semibold text-[#082840]">{row.entity}</td>
                    <td className="px-4 py-3 text-xs tabular-nums text-[#082840]">
                      {row.totalFields === 0
                        ? 'Empty (N/A)'
                        : `${row.enComplete}/${row.totalFields} (${enPct}%)`}
                    </td>
                    <td className="px-4 py-3 text-xs tabular-nums text-[#082840]">
                      {row.totalFields === 0
                        ? 'Empty (N/A)'
                        : `${row.arComplete}/${row.totalFields} (${arPct}%)`}
                    </td>
                    <td className="px-4 py-3">
                      {row.totalFields === 0 ? (
                        <StatusBadge label="No Records" tone="slate" />
                      ) : isComplete ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          100% Bilingual
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {row.missingDetails.length} missing
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onNavigate(row.moduleId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#082840] hover:text-[#C49A35]"
                      >
                        <span>Open</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
