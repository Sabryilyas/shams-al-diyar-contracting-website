'use client';

import React, { useState } from 'react';
import { Loader2, RotateCcw, Save, Sparkles } from 'lucide-react';
import {
  BilingualInputPair,
  ModuleHeader,
  SaveToast,
  StatusBadge,
} from '@/components/admin/AdminFormControls';
import { AR_DICTIONARY, EN_DICTIONARY } from '@/i18n/dictionaries';
import { useDemoStore } from '@/lib/demo-store';
import type { LocalizedText, SiteSettings } from '@/types';

interface ContentDraft {
  heroHeadline: LocalizedText;
  heroSubheadline: LocalizedText;
  aboutStory: LocalizedText;
  mission: LocalizedText;
  vision: LocalizedText;
}

function getDefaultContent(): ContentDraft {
  return {
    heroHeadline: {
      en: EN_DICTIONARY.home.hero.headline,
      ar: AR_DICTIONARY.home.hero.headline,
    },
    heroSubheadline: {
      en: EN_DICTIONARY.home.hero.subheadline,
      ar: AR_DICTIONARY.home.hero.subheadline,
    },
    aboutStory: {
      en: EN_DICTIONARY.about.story.paragraph1,
      ar: AR_DICTIONARY.about.story.paragraph1,
    },
    mission: {
      en: EN_DICTIONARY.about.missionVision.missionText,
      ar: AR_DICTIONARY.about.missionVision.missionText,
    },
    vision: {
      en: EN_DICTIONARY.about.missionVision.visionText,
      ar: AR_DICTIONARY.about.missionVision.visionText,
    },
  };
}

function buildDraftFromOverrides(
  overrides: SiteSettings['contentOverrides']
): ContentDraft {
  const defaults = getDefaultContent();
  return {
    heroHeadline: {
      en: overrides?.heroHeadline?.en ?? defaults.heroHeadline.en,
      ar: overrides?.heroHeadline?.ar ?? defaults.heroHeadline.ar,
    },
    heroSubheadline: {
      en: overrides?.heroSubheadline?.en ?? defaults.heroSubheadline.en,
      ar: overrides?.heroSubheadline?.ar ?? defaults.heroSubheadline.ar,
    },
    aboutStory: {
      en: overrides?.aboutStory?.en ?? defaults.aboutStory.en,
      ar: overrides?.aboutStory?.ar ?? defaults.aboutStory.ar,
    },
    mission: {
      en: overrides?.mission?.en ?? defaults.mission.en,
      ar: overrides?.mission?.ar ?? defaults.mission.ar,
    },
    vision: {
      en: overrides?.vision?.en ?? defaults.vision.en,
      ar: overrides?.vision?.ar ?? defaults.vision.ar,
    },
  };
}

function WebsiteContentForm({
  initialOverrides,
  isSaving,
  onSaveOverrides,
}: {
  initialOverrides: SiteSettings['contentOverrides'];
  isSaving: boolean;
  onSaveOverrides: (overrides: NonNullable<SiteSettings['contentOverrides']>) => Promise<void>;
}) {
  const [draft, setDraft] = useState<ContentDraft>(() =>
    buildDraftFromOverrides(initialOverrides)
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void onSaveOverrides({
      heroHeadline: {
        en: draft.heroHeadline.en.trim(),
        ar: draft.heroHeadline.ar.trim(),
      },
      heroSubheadline: {
        en: draft.heroSubheadline.en.trim(),
        ar: draft.heroSubheadline.ar.trim(),
      },
      aboutStory: {
        en: draft.aboutStory.en.trim(),
        ar: draft.aboutStory.ar.trim(),
      },
      mission: {
        en: draft.mission.en.trim(),
        ar: draft.mission.ar.trim(),
      },
      vision: {
        en: draft.vision.en.trim(),
        ar: draft.vision.ar.trim(),
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="rounded-sm border border-[#DCE2E8] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-[#F4F5F6] pb-3">
          <div>
            <h2 className="text-base font-bold text-[#082840]">Homepage Hero Copy</h2>
            <p className="text-xs text-[#485563]">
              Displayed prominently above the fold on /en and /ar.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDraft(getDefaultContent())}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#082840] hover:text-[#C49A35]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Fill Baseline Defaults</span>
          </button>
        </div>

        <div className="space-y-5">
          <BilingualInputPair
            label="Hero Headline"
            enValue={draft.heroHeadline.en}
            arValue={draft.heroHeadline.ar}
            onEnChange={(en) =>
              setDraft((prev) => ({ ...prev, heroHeadline: { ...prev.heroHeadline, en } }))
            }
            onArChange={(ar) =>
              setDraft((prev) => ({ ...prev, heroHeadline: { ...prev.heroHeadline, ar } }))
            }
            required
          />

          <BilingualInputPair
            label="Hero Subheadline"
            multiline
            rows={3}
            enValue={draft.heroSubheadline.en}
            arValue={draft.heroSubheadline.ar}
            onEnChange={(en) =>
              setDraft((prev) => ({
                ...prev,
                heroSubheadline: { ...prev.heroSubheadline, en },
              }))
            }
            onArChange={(ar) =>
              setDraft((prev) => ({
                ...prev,
                heroSubheadline: { ...prev.heroSubheadline, ar },
              }))
            }
            required
          />
        </div>
      </section>

      <section className="rounded-sm border border-[#DCE2E8] bg-white p-5 sm:p-6">
        <div className="mb-4 border-b border-[#F4F5F6] pb-3">
          <h2 className="text-base font-bold text-[#082840]">About Us Story, Mission &amp; Vision</h2>
          <p className="text-xs text-[#485563]">
            Keep historical dates accurate: Sri Lanka roots (2004), Qatar establishment (2026),
            Owner Anura Thotawattage.
          </p>
        </div>

        <div className="space-y-5">
          <BilingualInputPair
            label="Company Story (Lead Paragraph)"
            multiline
            rows={4}
            enValue={draft.aboutStory.en}
            arValue={draft.aboutStory.ar}
            onEnChange={(en) =>
              setDraft((prev) => ({ ...prev, aboutStory: { ...prev.aboutStory, en } }))
            }
            onArChange={(ar) =>
              setDraft((prev) => ({ ...prev, aboutStory: { ...prev.aboutStory, ar } }))
            }
            required
          />

          <BilingualInputPair
            label="Official Mission"
            multiline
            rows={3}
            enValue={draft.mission.en}
            arValue={draft.mission.ar}
            onEnChange={(en) =>
              setDraft((prev) => ({ ...prev, mission: { ...prev.mission, en } }))
            }
            onArChange={(ar) =>
              setDraft((prev) => ({ ...prev, mission: { ...prev.mission, ar } }))
            }
            required
          />

          <BilingualInputPair
            label="Official Vision"
            multiline
            rows={3}
            enValue={draft.vision.en}
            arValue={draft.vision.ar}
            onEnChange={(en) =>
              setDraft((prev) => ({ ...prev, vision: { ...prev.vision, en } }))
            }
            onArChange={(ar) =>
              setDraft((prev) => ({ ...prev, vision: { ...prev.vision, ar } }))
            }
            required
          />
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#061B2C] disabled:opacity-60"
        >
          {isSaving ? (
            <Loader2 className="h-4 w-4 animate-spin text-[#C49A35]" />
          ) : (
            <Save className="h-4 w-4 text-[#C49A35]" />
          )}
          <span>{isSaving ? 'Saving...' : 'Save Website Content'}</span>
        </button>
      </div>
    </form>
  );
}

export function WebsiteContentModule() {
  const { state, isHydrated, updateSiteSettings } = useDemoStore();
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const hasActiveOverrides = Boolean(state.siteSettings.contentOverrides);
  const formKey = `${isHydrated ? 'hydrated' : 'init'}-${state.lastUpdatedAt}`;

  const handleSave = async (overrides: NonNullable<SiteSettings['contentOverrides']>) => {
    setIsSaving(true);
    try {
      await updateSiteSettings({ contentOverrides: overrides });
      showToast('Website content overrides saved to PostgreSQL. Changes are live on Homepage & About Us.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save website content.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearOverrides = async () => {
    setIsSaving(true);
    try {
      await updateSiteSettings({ contentOverrides: undefined });
      showToast('Content overrides cleared — public pages now display baseline corporate dictionary text.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to revert website content.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="Website Content"
        description="Edit homepage hero headline/subheadline, About Us story, corporate mission, and vision in both English and Arabic via siteSettings.contentOverrides."
        badge={
          hasActiveOverrides ? (
            <StatusBadge label="Custom Overrides Active" tone="gold" />
          ) : (
            <StatusBadge label="Using Baseline Dictionary" tone="slate" />
          )
        }
        actions={
          <button
            type="button"
            onClick={() => void handleClearOverrides()}
            disabled={!hasActiveOverrides || isSaving}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-xs font-semibold text-[#082840] hover:border-[#082840] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Revert to Official Copy</span>
          </button>
        }
      />

      <SaveToast message={toast?.message ?? null} tone={toast?.tone ?? 'success'} />

      <WebsiteContentForm
        key={formKey}
        initialOverrides={state.siteSettings.contentOverrides}
        isSaving={isSaving}
        onSaveOverrides={handleSave}
      />
    </div>
  );
}
