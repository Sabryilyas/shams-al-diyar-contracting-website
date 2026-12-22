'use client';

import React, { useState } from 'react';
import {
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  MessageSquareQuote,
  Plus,
  Star,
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
import type { TestimonialItem } from '@/types';

interface TestimonialFormState {
  quoteEn: string;
  quoteAr: string;
  authorEn: string;
  authorAr: string;
  roleEn: string;
  roleAr: string;
  projectTypeEn: string;
  projectTypeAr: string;
  rating: number;
  visible: boolean;
}

function emptyTestimonialForm(): TestimonialFormState {
  return {
    quoteEn: '',
    quoteAr: '',
    authorEn: '',
    authorAr: '',
    roleEn: '',
    roleAr: '',
    projectTypeEn: '',
    projectTypeAr: '',
    rating: 5,
    visible: true,
  };
}

function testimonialToForm(t: TestimonialItem): TestimonialFormState {
  return {
    quoteEn: t.quote.en,
    quoteAr: t.quote.ar,
    authorEn: t.authorName.en,
    authorAr: t.authorName.ar,
    roleEn: t.roleOrCompany.en,
    roleAr: t.roleOrCompany.ar,
    projectTypeEn: t.projectType?.en ?? '',
    projectTypeAr: t.projectType?.ar ?? '',
    rating: t.rating ?? 5,
    visible: t.visible,
  };
}

export function TestimonialsModule() {
  const { state, addTestimonial, updateTestimonial, deleteTestimonial } = useDemoStore();
  const [editingId, setEditingId] = useState<string | 'new' | null>(null);
  const [form, setForm] = useState<TestimonialFormState>(emptyTestimonialForm);
  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const openCreate = () => {
    setForm(emptyTestimonialForm());
    setEditingId('new');
  };

  const openEdit = (t: TestimonialItem) => {
    setForm(testimonialToForm(t));
    setEditingId(t.id);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload: Omit<TestimonialItem, 'id'> = {
      quote: { en: form.quoteEn.trim(), ar: form.quoteAr.trim() },
      authorName: { en: form.authorEn.trim(), ar: form.authorAr.trim() },
      roleOrCompany: { en: form.roleEn.trim(), ar: form.roleAr.trim() },
      projectType:
        form.projectTypeEn.trim() || form.projectTypeAr.trim()
          ? { en: form.projectTypeEn.trim(), ar: form.projectTypeAr.trim() }
          : undefined,
      rating: form.rating,
      visible: form.visible,
    };

    setIsSaving(true);
    try {
      if (editingId === 'new') {
        await addTestimonial(payload);
        showToast(`Added testimonial from "${payload.authorName.en}".`);
      } else if (editingId) {
        await updateTestimonial(editingId, payload);
        showToast(`Updated testimonial from "${payload.authorName.en}".`);
      }
      setEditingId(null);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save testimonial.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleVisible = async (t: TestimonialItem) => {
    setBusyId(t.id);
    try {
      await updateTestimonial(t.id, { visible: !t.visible });
      showToast(`Testimonial by "${t.authorName.en}" is now ${!t.visible ? 'visible' : 'hidden'}.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update visibility.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (t: TestimonialItem) => {
    setBusyId(t.id);
    try {
      await deleteTestimonial(t.id);
      if (editingId === t.id) setEditingId(null);
      showToast(`Deleted testimonial by "${t.authorName.en}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete testimonial.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="Testimonials"
        description="Starts empty by default (no fabricated endorsements). Add, edit, toggle visibility, or remove verified client testimonials."
        badge={<StatusBadge label={`${state.testimonials.length} Testimonials`} tone="navy" />}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-4 py-2 text-xs font-semibold text-white hover:bg-[#061B2C]"
          >
            <Plus className="h-4 w-4 text-[#C49A35]" />
            <span>Add Testimonial</span>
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
              {editingId === 'new' ? 'Add Client Testimonial' : 'Edit Client Testimonial'}
            </h2>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              aria-label="Close testimonial editor"
              className="rounded-sm p-1 text-[#485563] hover:bg-[#F4F5F6]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-5">
            <BilingualInputPair
              label="Client Quote"
              multiline
              rows={3}
              enValue={form.quoteEn}
              arValue={form.quoteAr}
              onEnChange={(quoteEn) => setForm((prev) => ({ ...prev, quoteEn }))}
              onArChange={(quoteAr) => setForm((prev) => ({ ...prev, quoteAr }))}
              required
            />

            <BilingualInputPair
              label="Client / Author Name"
              enValue={form.authorEn}
              arValue={form.authorAr}
              onEnChange={(authorEn) => setForm((prev) => ({ ...prev, authorEn }))}
              onArChange={(authorAr) => setForm((prev) => ({ ...prev, authorAr }))}
              required
            />

            <BilingualInputPair
              label="Role or Company"
              enValue={form.roleEn}
              arValue={form.roleAr}
              onEnChange={(roleEn) => setForm((prev) => ({ ...prev, roleEn }))}
              onArChange={(roleAr) => setForm((prev) => ({ ...prev, roleAr }))}
              required
            />

            <BilingualInputPair
              label="Project Type (Optional)"
              enValue={form.projectTypeEn}
              arValue={form.projectTypeAr}
              onEnChange={(projectTypeEn) => setForm((prev) => ({ ...prev, projectTypeEn }))}
              onArChange={(projectTypeAr) => setForm((prev) => ({ ...prev, projectTypeAr }))}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Rating (1–5)
                </label>
                <select
                  value={form.rating}
                  onChange={(e) => setForm((prev) => ({ ...prev, rating: Number(e.target.value) }))}
                  className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840]"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Stars
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#082840]">
                  <input
                    type="checkbox"
                    checked={form.visible}
                    onChange={(e) => setForm((prev) => ({ ...prev, visible: e.target.checked }))}
                    className="h-4 w-4 rounded border-[#DCE2E8]"
                  />
                  <span>Visible on Public Website</span>
                </label>
              </div>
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
                      ? 'Save Testimonial'
                      : 'Update Testimonial'}
                </span>
              </button>
            </div>
          </div>
        </form>
      ) : null}

      {state.testimonials.length === 0 ? (
        <EmptyModuleState
          icon={<MessageSquareQuote className="h-6 w-6" />}
          title="No Testimonials Added Yet"
          description="Client testimonials start empty by default to maintain strict factual accuracy until verified feedback is approved."
          action={
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-4 py-2 text-xs font-semibold text-white hover:bg-[#061B2C]"
            >
              <Plus className="h-4 w-4 text-[#C49A35]" />
              <span>Add First Testimonial</span>
            </button>
          }
        />
      ) : (
        <div className="space-y-3">
          {state.testimonials.map((t) => {
            const isBusy = busyId === t.id;
            return (
              <article
                key={t.id}
                className="rounded-sm border border-[#DCE2E8] bg-white p-4 sm:p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge
                        label={t.visible ? 'Visible' : 'Hidden'}
                        tone={t.visible ? 'green' : 'slate'}
                      />
                      {t.rating ? (
                        <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#C49A35]">
                          {Array.from({ length: t.rating }).map((_, idx) => (
                            <Star key={idx} className="h-3.5 w-3.5 fill-[#C49A35]" />
                          ))}
                        </span>
                      ) : null}
                      {t.projectType?.en ? (
                        <StatusBadge label={t.projectType.en} tone="navy" />
                      ) : null}
                    </div>
                    <blockquote className="text-sm italic text-[#082840]">
                      &ldquo;{t.quote.en}&rdquo;
                    </blockquote>
                    <blockquote dir="rtl" className="text-xs text-[#485563]">
                      &laquo;{t.quote.ar}&raquo;
                    </blockquote>
                    <p className="text-xs font-semibold text-[#082840]">
                      {t.authorName.en} — <span className="font-normal text-[#485563]">{t.roleOrCompany.en}</span>
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleToggleVisible(t)}
                      className="inline-flex items-center gap-1 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-2.5 py-1.5 text-xs font-semibold text-[#082840] hover:border-[#082840] disabled:opacity-60"
                    >
                      {isBusy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : t.visible ? (
                        <Eye className="h-3.5 w-3.5" />
                      ) : (
                        <EyeOff className="h-3.5 w-3.5" />
                      )}
                      <span>{t.visible ? 'Hide' : 'Show'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => openEdit(t)}
                      className="rounded-sm border border-[#DCE2E8] bg-white p-1.5 text-[#082840] hover:border-[#082840]"
                      aria-label={`Edit testimonial from ${t.authorName.en}`}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleDelete(t)}
                      className="rounded-sm border border-[#DCE2E8] bg-white p-1.5 text-rose-700 hover:border-rose-300 hover:bg-rose-50 disabled:opacity-60"
                      aria-label={`Delete testimonial from ${t.authorName.en}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
