'use client';

import React, { useState } from 'react';
import {
  Edit3,
  Loader2,
  Megaphone,
  Plus,
  ToggleLeft,
  ToggleRight,
  Trash2,
  X,
} from 'lucide-react';
import {
  BilingualInputPair,
  EmptyModuleState,
  ModuleHeader,
  SaveToast,
  StatusBadge,
} from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import type { BannerItem, BannerPlacement } from '@/types';

interface BannerFormState {
  placement: BannerPlacement;
  variant: 'navy' | 'gold' | 'surface';
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  ctaLabelEn: string;
  ctaLabelAr: string;
  ctaHref: string;
  active: boolean;
}

function emptyBannerForm(): BannerFormState {
  return {
    placement: 'top_announcement',
    variant: 'gold',
    titleEn: '',
    titleAr: '',
    subtitleEn: '',
    subtitleAr: '',
    ctaLabelEn: 'Request a Quote',
    ctaLabelAr: 'اطلب عرض سعر',
    ctaHref: '/en/request-quote',
    active: true,
  };
}

function bannerToForm(b: BannerItem): BannerFormState {
  return {
    placement: b.placement,
    variant: b.variant ?? 'gold',
    titleEn: b.title.en,
    titleAr: b.title.ar,
    subtitleEn: b.subtitle?.en ?? '',
    subtitleAr: b.subtitle?.ar ?? '',
    ctaLabelEn: b.ctaLabel?.en ?? '',
    ctaLabelAr: b.ctaLabel?.ar ?? '',
    ctaHref: b.ctaHref ?? '',
    active: b.active,
  };
}

export function BannersModule() {
  const { state, addBanner, updateBanner, deleteBanner } = useDemoStore();
  const [editingId, setEditingId] = useState<string | 'new' | null>(null);
  const [form, setForm] = useState<BannerFormState>(emptyBannerForm);
  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const openCreate = () => {
    setForm(emptyBannerForm());
    setEditingId('new');
  };

  const openEdit = (banner: BannerItem) => {
    setForm(bannerToForm(banner));
    setEditingId(banner.id);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload: Omit<BannerItem, 'id'> = {
      placement: form.placement,
      variant: form.variant,
      title: { en: form.titleEn.trim(), ar: form.titleAr.trim() },
      subtitle:
        form.subtitleEn.trim() || form.subtitleAr.trim()
          ? { en: form.subtitleEn.trim(), ar: form.subtitleAr.trim() }
          : undefined,
      ctaLabel:
        form.ctaLabelEn.trim() || form.ctaLabelAr.trim()
          ? { en: form.ctaLabelEn.trim(), ar: form.ctaLabelAr.trim() }
          : undefined,
      ctaHref: form.ctaHref.trim() || undefined,
      active: form.active,
    };

    setIsSaving(true);
    try {
      if (editingId === 'new') {
        await addBanner(payload);
        showToast(`Created banner "${payload.title.en}".`);
      } else if (editingId) {
        await updateBanner(editingId, payload);
        showToast(`Updated banner "${payload.title.en}".`);
      }
      setEditingId(null);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save banner.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleActive = async (banner: BannerItem) => {
    setBusyId(banner.id);
    try {
      await updateBanner(banner.id, { active: !banner.active });
      showToast(`Banner "${banner.title.en}" ${!banner.active ? 'activated' : 'paused'}.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update banner.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (banner: BannerItem) => {
    setBusyId(banner.id);
    try {
      await deleteBanner(banner.id);
      if (editingId === banner.id) setEditingId(null);
      showToast(`Deleted banner "${banner.title.en}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete banner.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const activeCount = state.banners.filter((b) => b.active).length;

  return (
    <div>
      <ModuleHeader
        title="Website Banners"
        description="Manage announcement, hero highlight, careers notice, and quotation CTA banners across the site."
        badge={<StatusBadge label={`${activeCount} Active / ${state.banners.length} Total`} tone="navy" />}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-4 py-2 text-xs font-semibold text-white hover:bg-[#061B2C]"
          >
            <Plus className="h-4 w-4 text-[#C49A35]" />
            <span>Add Banner</span>
          </button>
        }
      />

      <SaveToast message={toast?.message ?? null} tone={toast?.tone ?? 'success'} />

      {editingId ? (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="mb-6 rounded-sm border-2 border-[#082840] bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#DCE2E8] pb-3">
            <h2 className="text-base font-bold text-[#082840]">
              {editingId === 'new' ? 'Create Website Banner' : 'Edit Website Banner'}
            </h2>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              aria-label="Close banner editor"
              className="rounded-sm p-1 text-[#485563] hover:bg-[#F4F5F6]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Placement
                </label>
                <select
                  value={form.placement}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, placement: e.target.value as BannerPlacement }))
                  }
                  className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840]"
                >
                  <option value="top_announcement">Top Announcement</option>
                  <option value="hero_highlight">Hero Highlight</option>
                  <option value="careers_notice">Careers Notice</option>
                  <option value="quotation_cta">Quotation CTA</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Visual Variant
                </label>
                <select
                  value={form.variant}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      variant: e.target.value as 'navy' | 'gold' | 'surface',
                    }))
                  }
                  className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840]"
                >
                  <option value="gold">Champagne Gold</option>
                  <option value="navy">Primary Navy</option>
                  <option value="surface">Light Surface</option>
                </select>
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#082840]">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => setForm((prev) => ({ ...prev, active: e.target.checked }))}
                    className="h-4 w-4 rounded border-[#DCE2E8]"
                  />
                  <span>Banner Active</span>
                </label>
              </div>
            </div>

            <BilingualInputPair
              label="Banner Title"
              enValue={form.titleEn}
              arValue={form.titleAr}
              onEnChange={(titleEn) => setForm((prev) => ({ ...prev, titleEn }))}
              onArChange={(titleAr) => setForm((prev) => ({ ...prev, titleAr }))}
              required
            />

            <BilingualInputPair
              label="Subtitle (Optional)"
              multiline
              rows={2}
              enValue={form.subtitleEn}
              arValue={form.subtitleAr}
              onEnChange={(subtitleEn) => setForm((prev) => ({ ...prev, subtitleEn }))}
              onArChange={(subtitleAr) => setForm((prev) => ({ ...prev, subtitleAr }))}
            />

            <BilingualInputPair
              label="CTA Button Label (Optional)"
              enValue={form.ctaLabelEn}
              arValue={form.ctaLabelAr}
              onEnChange={(ctaLabelEn) => setForm((prev) => ({ ...prev, ctaLabelEn }))}
              onArChange={(ctaLabelAr) => setForm((prev) => ({ ...prev, ctaLabelAr }))}
            />

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                CTA Link Path / URL
              </label>
              <input
                type="text"
                value={form.ctaHref}
                onChange={(e) => setForm((prev) => ({ ...prev, ctaHref: e.target.value }))}
                placeholder="/en/request-quote"
                className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 font-mono text-sm text-[#082840]"
              />
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setEditingId(null)}
                className="rounded-sm border border-[#DCE2E8] bg-white px-4 py-2 text-xs font-semibold text-[#485563]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-5 py-2 text-xs font-semibold text-white hover:bg-[#061B2C] disabled:opacity-60"
              >
                {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                <span>
                  {isSaving
                    ? 'Saving...'
                    : editingId === 'new'
                      ? 'Publish Banner'
                      : 'Save Banner'}
                </span>
              </button>
            </div>
          </div>
        </form>
      ) : null}

      {state.banners.length === 0 ? (
        <EmptyModuleState
          icon={<Megaphone className="h-6 w-6" />}
          title="No Website Banners Configured"
          description="Create announcement or hero highlight banners to surface promotions or official notices across the public site."
          action={
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-4 w-4 text-[#C49A35]" />
              <span>Add Banner</span>
            </button>
          }
        />
      ) : (
        <div className="space-y-3">
          {state.banners.map((banner) => {
            const isBusy = busyId === banner.id;
            return (
              <article
                key={banner.id}
                className="flex flex-col justify-between gap-4 rounded-sm border border-[#DCE2E8] bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      label={banner.active ? 'Active' : 'Paused'}
                      tone={banner.active ? 'green' : 'slate'}
                    />
                    <StatusBadge label={banner.placement} tone="navy" />
                    <StatusBadge label={`variant: ${banner.variant ?? 'gold'}`} tone="gold" />
                  </div>
                  <h3 className="text-sm font-bold text-[#082840]">{banner.title.en}</h3>
                  <p dir="rtl" className="text-xs text-[#485563]">
                    {banner.title.ar}
                  </p>
                  {banner.subtitle?.en ? (
                    <p className="text-xs text-[#485563]">{banner.subtitle.en}</p>
                  ) : null}
                  {banner.ctaHref ? (
                    <p className="font-mono text-[11px] text-[#082840]">
                      CTA: {banner.ctaLabel?.en ?? 'Link'} → {banner.ctaHref}
                    </p>
                  ) : null}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleToggleActive(banner)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-3 py-1.5 text-xs font-semibold text-[#082840] hover:border-[#082840] disabled:opacity-60"
                  >
                    {isBusy ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[#082840]" />
                    ) : banner.active ? (
                      <ToggleRight className="h-4 w-4 text-emerald-700" />
                    ) : (
                      <ToggleLeft className="h-4 w-4 text-[#485563]" />
                    )}
                    <span>{banner.active ? 'Disable' : 'Enable'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => openEdit(banner)}
                    aria-label={`Edit banner ${banner.title.en}`}
                    className="rounded-sm border border-[#DCE2E8] bg-white p-1.5 text-[#082840] hover:border-[#082840]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleDelete(banner)}
                    aria-label={`Delete banner ${banner.title.en}`}
                    className="rounded-sm border border-[#DCE2E8] bg-white p-1.5 text-rose-700 hover:border-rose-300 hover:bg-rose-50 disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
