'use client';

import React, { useState } from 'react';
import { Briefcase, Edit3, Loader2, Plus, ToggleLeft, ToggleRight, Trash2, X } from 'lucide-react';
import { formatAdminDate, slugify } from '@/components/admin/admin-types';
import {
  BilingualInputPair,
  EmptyModuleState,
  ModuleHeader,
  SaveToast,
  StatusBadge,
} from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import type { EmploymentType, VacancyItem } from '@/types';

interface VacancyFormState {
  slug: string;
  titleEn: string;
  titleAr: string;
  departmentEn: string;
  departmentAr: string;
  locationEn: string;
  locationAr: string;
  employmentType: EmploymentType;
  experienceEn: string;
  experienceAr: string;
  summaryEn: string;
  summaryAr: string;
  responsibilitiesEn: string;
  responsibilitiesAr: string;
  requirementsEn: string;
  requirementsAr: string;
  isOpen: boolean;
}

function emptyVacancyForm(): VacancyFormState {
  return {
    slug: '',
    titleEn: '',
    titleAr: '',
    departmentEn: 'Site Operations',
    departmentAr: 'العمليات الميدانية',
    locationEn: 'Doha, Qatar',
    locationAr: 'الدوحة، قطر',
    employmentType: 'full_time',
    experienceEn: '3+ years in contracting / construction',
    experienceAr: 'خبرة 3 سنوات فأكثر في المقاولات والبناء',
    summaryEn: '',
    summaryAr: '',
    responsibilitiesEn: '',
    responsibilitiesAr: '',
    requirementsEn: '',
    requirementsAr: '',
    isOpen: true,
  };
}

function vacancyToForm(v: VacancyItem): VacancyFormState {
  return {
    slug: v.slug,
    titleEn: v.title.en,
    titleAr: v.title.ar,
    departmentEn: v.department.en,
    departmentAr: v.department.ar,
    locationEn: v.location.en,
    locationAr: v.location.ar,
    employmentType: v.employmentType,
    experienceEn: v.experienceRequired.en,
    experienceAr: v.experienceRequired.ar,
    summaryEn: v.summary.en,
    summaryAr: v.summary.ar,
    responsibilitiesEn: v.responsibilities.en.join('\n'),
    responsibilitiesAr: v.responsibilities.ar.join('\n'),
    requirementsEn: v.requirements.en.join('\n'),
    requirementsAr: v.requirements.ar.join('\n'),
    isOpen: v.isOpen,
  };
}

export function VacanciesModule() {
  const { state, addVacancy, updateVacancy, deleteVacancy } = useDemoStore();
  const [editingId, setEditingId] = useState<string | 'new' | null>(null);
  const [form, setForm] = useState<VacancyFormState>(emptyVacancyForm);
  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const openCreate = () => {
    setForm(emptyVacancyForm());
    setEditingId('new');
  };

  const openEdit = (vacancy: VacancyItem) => {
    setForm(vacancyToForm(vacancy));
    setEditingId(vacancy.id);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload: Omit<VacancyItem, 'id' | 'postedAt'> = {
      slug: slugify(form.slug || form.titleEn) || `vacancy-${Date.now()}`,
      title: { en: form.titleEn.trim(), ar: form.titleAr.trim() },
      department: { en: form.departmentEn.trim(), ar: form.departmentAr.trim() },
      location: { en: form.locationEn.trim(), ar: form.locationAr.trim() },
      employmentType: form.employmentType,
      experienceRequired: { en: form.experienceEn.trim(), ar: form.experienceAr.trim() },
      summary: { en: form.summaryEn.trim(), ar: form.summaryAr.trim() },
      responsibilities: {
        en: form.responsibilitiesEn
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        ar: form.responsibilitiesAr
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      },
      requirements: {
        en: form.requirementsEn
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        ar: form.requirementsAr
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      },
      isOpen: form.isOpen,
    };

    setIsSaving(true);
    try {
      if (editingId === 'new') {
        await addVacancy(payload);
        showToast(`Created vacancy "${payload.title.en}" — live on /en/careers & /ar/careers.`);
      } else if (editingId) {
        await updateVacancy(editingId, payload);
        showToast(`Updated vacancy "${payload.title.en}".`);
      }
      setEditingId(null);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save vacancy.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleOpen = async (vacancy: VacancyItem) => {
    const next = !vacancy.isOpen;
    setBusyId(vacancy.id);
    try {
      await updateVacancy(vacancy.id, { isOpen: next });
      showToast(`"${vacancy.title.en}" is now ${next ? 'Open' : 'Closed'} on /careers.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update vacancy status.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (vacancy: VacancyItem) => {
    setBusyId(vacancy.id);
    try {
      await deleteVacancy(vacancy.id);
      if (editingId === vacancy.id) setEditingId(null);
      showToast(`Deleted vacancy "${vacancy.title.en}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete vacancy.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const openCount = state.vacancies.filter((v) => v.isOpen).length;

  return (
    <div>
      <ModuleHeader
        title="Job Vacancies"
        description="Create, edit, open/close, or delete career vacancies. Changes synchronize immediately with /[lang]/careers."
        badge={
          <div className="flex items-center gap-1.5">
            <StatusBadge label={`${openCount} Open`} tone="green" />
            <StatusBadge label={`${state.vacancies.length - openCount} Closed`} tone="slate" />
          </div>
        }
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-4 py-2 text-xs font-semibold text-white hover:bg-[#061B2C]"
          >
            <Plus className="h-4 w-4 text-[#C49A35]" />
            <span>Post Vacancy</span>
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
              {editingId === 'new' ? 'Create Job Vacancy' : 'Edit Job Vacancy'}
            </h2>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              aria-label="Close vacancy editor"
              className="rounded-sm p-1 text-[#485563] hover:bg-[#F4F5F6]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-5">
            <BilingualInputPair
              label="Position Title"
              enValue={form.titleEn}
              arValue={form.titleAr}
              onEnChange={(titleEn) =>
                setForm((prev) => ({
                  ...prev,
                  titleEn,
                  slug: editingId === 'new' && !prev.slug ? slugify(titleEn) : prev.slug,
                }))
              }
              onArChange={(titleAr) => setForm((prev) => ({ ...prev, titleAr }))}
              required
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Slug
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))}
                  className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 font-mono text-sm text-[#082840]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Employment Type
                </label>
                <select
                  value={form.employmentType}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      employmentType: e.target.value as EmploymentType,
                    }))
                  }
                  className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840]"
                >
                  <option value="full_time">Full Time</option>
                  <option value="contract">Contract</option>
                  <option value="part_time">Part Time</option>
                </select>
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#082840]">
                  <input
                    type="checkbox"
                    checked={form.isOpen}
                    onChange={(e) => setForm((prev) => ({ ...prev, isOpen: e.target.checked }))}
                    className="h-4 w-4 rounded border-[#DCE2E8]"
                  />
                  <span>Accepting Applications (isOpen)</span>
                </label>
              </div>
            </div>

            <BilingualInputPair
              label="Department"
              enValue={form.departmentEn}
              arValue={form.departmentAr}
              onEnChange={(departmentEn) => setForm((prev) => ({ ...prev, departmentEn }))}
              onArChange={(departmentAr) => setForm((prev) => ({ ...prev, departmentAr }))}
              required
            />

            <BilingualInputPair
              label="Location"
              enValue={form.locationEn}
              arValue={form.locationAr}
              onEnChange={(locationEn) => setForm((prev) => ({ ...prev, locationEn }))}
              onArChange={(locationAr) => setForm((prev) => ({ ...prev, locationAr }))}
              required
            />

            <BilingualInputPair
              label="Experience Required"
              enValue={form.experienceEn}
              arValue={form.experienceAr}
              onEnChange={(experienceEn) => setForm((prev) => ({ ...prev, experienceEn }))}
              onArChange={(experienceAr) => setForm((prev) => ({ ...prev, experienceAr }))}
              required
            />

            <BilingualInputPair
              label="Role Summary"
              multiline
              rows={3}
              enValue={form.summaryEn}
              arValue={form.summaryAr}
              onEnChange={(summaryEn) => setForm((prev) => ({ ...prev, summaryEn }))}
              onArChange={(summaryAr) => setForm((prev) => ({ ...prev, summaryAr }))}
              required
            />

            <BilingualInputPair
              label="Key Responsibilities (one per line)"
              multiline
              rows={3}
              enValue={form.responsibilitiesEn}
              arValue={form.responsibilitiesAr}
              onEnChange={(responsibilitiesEn) =>
                setForm((prev) => ({ ...prev, responsibilitiesEn }))
              }
              onArChange={(responsibilitiesAr) =>
                setForm((prev) => ({ ...prev, responsibilitiesAr }))
              }
            />

            <BilingualInputPair
              label="Requirements (one per line)"
              multiline
              rows={3}
              enValue={form.requirementsEn}
              arValue={form.requirementsAr}
              onEnChange={(requirementsEn) => setForm((prev) => ({ ...prev, requirementsEn }))}
              onArChange={(requirementsAr) => setForm((prev) => ({ ...prev, requirementsAr }))}
            />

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
                      ? 'Publish Vacancy'
                      : 'Save Vacancy'}
                </span>
              </button>
            </div>
          </div>
        </form>
      ) : null}

      {state.vacancies.length === 0 ? (
        <EmptyModuleState
          icon={<Briefcase className="h-6 w-6" />}
          title="No Active Vacancies"
          description="Careers displays 'NO CURRENT VACANCIES' and invites general CV submissions until management publishes open positions here."
          action={
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-4 py-2 text-xs font-semibold text-white hover:bg-[#061B2C]"
            >
              <Plus className="h-4 w-4 text-[#C49A35]" />
              <span>Create First Vacancy</span>
            </button>
          }
        />
      ) : (
        <div className="space-y-3">
          {state.vacancies.map((vacancy) => {
            const isBusy = busyId === vacancy.id;
            return (
              <div
                key={vacancy.id}
                className="flex flex-col justify-between gap-4 rounded-sm border border-[#DCE2E8] bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      label={vacancy.isOpen ? 'Open' : 'Closed'}
                      tone={vacancy.isOpen ? 'green' : 'slate'}
                    />
                    <StatusBadge label={vacancy.employmentType.replace('_', ' ')} tone="navy" />
                    <span className="text-xs text-[#485563]">
                      Posted {formatAdminDate(vacancy.postedAt)}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#082840]">
                    {vacancy.title.en}{' '}
                    <span className="font-normal text-[#485563]">/ {vacancy.title.ar}</span>
                  </h3>
                  <p className="text-xs text-[#485563]">
                    {vacancy.department.en} • {vacancy.location.en} • {vacancy.experienceRequired.en}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleToggleOpen(vacancy)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-3 py-1.5 text-xs font-semibold text-[#082840] hover:border-[#082840] disabled:opacity-60"
                  >
                    {isBusy ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[#082840]" />
                    ) : vacancy.isOpen ? (
                      <ToggleRight className="h-4 w-4 text-emerald-700" />
                    ) : (
                      <ToggleLeft className="h-4 w-4 text-[#485563]" />
                    )}
                    <span>{vacancy.isOpen ? 'Close Role' : 'Reopen Role'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => openEdit(vacancy)}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#082840] hover:border-[#082840]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleDelete(vacancy)}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:border-rose-300 hover:bg-rose-50 disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
