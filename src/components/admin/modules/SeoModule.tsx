'use client';

import React, { useState } from 'react';
import { Loader2, RotateCcw, Save, Search } from 'lucide-react';
import {
  BilingualInputPair,
  ImagePickerField,
  ModuleHeader,
  SaveToast,
} from '@/components/admin/AdminFormControls';
import { DEFAULT_SEO_SETTINGS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { SeoSettings } from '@/types';

function SeoForm({
  initialSeo,
  isSaving,
  onSave,
}: {
  initialSeo: SeoSettings;
  isSaving: boolean;
  onSave: (updates: Partial<SeoSettings>) => Promise<void>;
}) {
  const [titleEn, setTitleEn] = useState(initialSeo.defaultTitle.en);
  const [titleAr, setTitleAr] = useState(initialSeo.defaultTitle.ar);
  const [descEn, setDescEn] = useState(initialSeo.defaultDescription.en);
  const [descAr, setDescAr] = useState(initialSeo.defaultDescription.ar);
  const [titleTemplate, setTitleTemplate] = useState(initialSeo.titleTemplate);
  const [canonicalBaseUrl, setCanonicalBaseUrl] = useState(initialSeo.canonicalBaseUrl);
  const [ogImage, setOgImage] = useState(initialSeo.ogImage);
  const [keywordsEn, setKeywordsEn] = useState(initialSeo.keywords.en.join(', '));
  const [keywordsAr, setKeywordsAr] = useState(initialSeo.keywords.ar.join('، '));

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void onSave({
      defaultTitle: { en: titleEn.trim(), ar: titleAr.trim() },
      defaultDescription: { en: descEn.trim(), ar: descAr.trim() },
      titleTemplate: titleTemplate.trim(),
      canonicalBaseUrl: canonicalBaseUrl.trim(),
      ogImage: ogImage.trim(),
      keywords: {
        en: keywordsEn
          .split(',')
          .map((k) => k.trim())
          .filter(Boolean),
        ar: keywordsAr
          .split(/[,،]/)
          .map((k) => k.trim())
          .filter(Boolean),
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="space-y-5 rounded-sm border border-[#DCE2E8] bg-white p-5 sm:p-6">
        <h2 className="border-b border-[#F4F5F6] pb-3 text-base font-bold text-[#082840]">
          Global Search Metadata
        </h2>

        <BilingualInputPair
          label="Default Page Title"
          enValue={titleEn}
          arValue={titleAr}
          onEnChange={setTitleEn}
          onArChange={setTitleAr}
          required
        />

        <BilingualInputPair
          label="Default Meta Description"
          multiline
          rows={3}
          enValue={descEn}
          arValue={descAr}
          onEnChange={setDescEn}
          onArChange={setDescAr}
          required
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="seo-template"
              className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
            >
              Title Template *
            </label>
            <input
              id="seo-template"
              type="text"
              required
              value={titleTemplate}
              onChange={(e) => setTitleTemplate(e.target.value)}
              placeholder="%s | Shams Al Diyar Contracting"
              className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840]"
            />
          </div>
          <div>
            <label
              htmlFor="seo-canonical"
              className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]"
            >
              Canonical Base URL *
            </label>
            <input
              id="seo-canonical"
              type="url"
              required
              value={canonicalBaseUrl}
              onChange={(e) => setCanonicalBaseUrl(e.target.value)}
              placeholder="https://shamsaldiyar.qa"
              className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840]"
            />
          </div>
        </div>

        <ImagePickerField
          label="Default OpenGraph (OG) Image"
          value={ogImage}
          onChange={setOgImage}
        />

        <BilingualInputPair
          label="Target Keywords (comma-separated)"
          multiline
          rows={2}
          enValue={keywordsEn}
          arValue={keywordsAr}
          onEnChange={setKeywordsEn}
          onArChange={setKeywordsAr}
        />
      </section>

      {/* Live SERP Preview */}
      <section className="rounded-sm border border-[#DCE2E8] bg-white p-5">
        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#082840]">
          <Search className="h-4 w-4 text-[#C49A35]" />
          <span>Search Result Preview</span>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-sm border border-[#F4F5F6] bg-[#F4F5F6]/60 p-4">
            <p className="truncate text-xs text-emerald-800">{canonicalBaseUrl}/en</p>
            <p className="mt-1 truncate text-base font-semibold text-[#1a0dab]">{titleEn}</p>
            <p className="mt-1 line-clamp-2 text-xs text-[#485563]">{descEn}</p>
          </div>
          <div dir="rtl" className="rounded-sm border border-[#F4F5F6] bg-[#F4F5F6]/60 p-4">
            <p dir="ltr" className="truncate text-left text-xs text-emerald-800">
              {canonicalBaseUrl}/ar
            </p>
            <p className="mt-1 truncate text-base font-semibold text-[#1a0dab]">{titleAr}</p>
            <p className="mt-1 line-clamp-2 text-xs text-[#485563]">{descAr}</p>
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#061B2C] disabled:opacity-60"
        >
          {isSaving ? (
            <Loader2 className="h-4 w-4 animate-spin text-[#C49A35]" />
          ) : (
            <Save className="h-4 w-4 text-[#C49A35]" />
          )}
          <span>{isSaving ? 'Saving...' : 'Save SEO Settings'}</span>
        </button>
      </div>
    </form>
  );
}

export function SeoModule() {
  const { state, isHydrated, updateSeoSettings } = useDemoStore();
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const formKey = `${isHydrated ? 'hydrated' : 'init'}-${state.lastUpdatedAt}`;

  const handleSave = async (updates: Partial<SeoSettings>) => {
    setIsSaving(true);
    try {
      await updateSeoSettings(updates);
      showToast('SEO settings updated in PostgreSQL.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save SEO settings.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    setIsSaving(true);
    try {
      await updateSeoSettings(DEFAULT_SEO_SETTINGS);
      showToast('Restored default SEO settings.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to restore SEO defaults.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="SEO Settings"
        description="Configure default titles, meta descriptions, title template, canonical base URL, OpenGraph image, and bilingual keywords."
        actions={
          <button
            type="button"
            disabled={isSaving}
            onClick={() => void handleReset()}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-xs font-semibold text-[#082840] hover:border-[#082840] disabled:opacity-60"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restore SEO Defaults</span>
          </button>
        }
      />

      <SaveToast message={toast?.message ?? null} tone={toast?.tone ?? 'success'} />

      <SeoForm
        key={formKey}
        initialSeo={state.seoSettings}
        isSaving={isSaving}
        onSave={handleSave}
      />
    </div>
  );
}
