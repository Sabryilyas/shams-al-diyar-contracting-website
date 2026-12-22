'use client';

import React, { useState } from 'react';
import {
  Edit3,
  FolderKanban,
  Images,
  Loader2,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  PROJECT_SECTOR_OPTIONS,
  slugify,
} from '@/components/admin/admin-types';
import {
  BilingualInputPair,
  EmptyModuleState,
  ImagePickerField,
  ModuleHeader,
  SaveToast,
  StatusBadge,
} from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import type { ProjectItem, ProjectStatus } from '@/types';

interface ProjectFormState {
  slug: string;
  titleEn: string;
  titleAr: string;
  categoryEn: string;
  categoryAr: string;
  sector: string;
  locationEn: string;
  locationAr: string;
  status: ProjectStatus;
  year: string;
  startDate: string;
  completionDate: string;
  clientName: string;
  clientTypeEn: string;
  clientTypeAr: string;
  summaryEn: string;
  summaryAr: string;
  scopeEn: string;
  scopeAr: string;
  image: string;
  galleryUrls: string;
  beforeImage: string;
  afterImage: string;
  featured: boolean;
  isCaseStudy: boolean;
}

function emptyProjectForm(): ProjectFormState {
  return {
    slug: '',
    titleEn: '',
    titleAr: '',
    categoryEn: 'Commercial',
    categoryAr: 'تجاري',
    sector: 'Commercial',
    locationEn: 'Doha, Qatar',
    locationAr: 'الدوحة، قطر',
    status: 'ongoing',
    year: '2026',
    startDate: '',
    completionDate: '',
    clientName: '',
    clientTypeEn: 'Private Client',
    clientTypeAr: 'عميل خاص',
    summaryEn: '',
    summaryAr: '',
    scopeEn: '',
    scopeAr: '',
    image: '/images/hero/hero-construction-site.jpg',
    galleryUrls: '',
    beforeImage: '',
    afterImage: '',
    featured: true,
    isCaseStudy: false,
  };
}

function projectToForm(p: ProjectItem): ProjectFormState {
  return {
    slug: p.slug,
    titleEn: p.title.en,
    titleAr: p.title.ar,
    categoryEn: p.category.en,
    categoryAr: p.category.ar,
    sector: p.sector,
    locationEn: p.location.en,
    locationAr: p.location.ar,
    status: p.status,
    year: p.year ?? '',
    startDate: p.startDate ?? '',
    completionDate: p.completionDate ?? '',
    clientName: p.clientName ?? '',
    clientTypeEn: p.clientType?.en ?? '',
    clientTypeAr: p.clientType?.ar ?? '',
    summaryEn: p.summary.en,
    summaryAr: p.summary.ar,
    scopeEn: p.scope.en.join('\n'),
    scopeAr: p.scope.ar.join('\n'),
    image: p.image,
    galleryUrls: (p.gallery ?? []).join('\n'),
    beforeImage: p.beforeImage ?? '',
    afterImage: p.afterImage ?? '',
    featured: Boolean(p.featured),
    isCaseStudy: Boolean(p.isCaseStudy),
  };
}

export function ProjectsModule() {
  const { state, addProject, updateProject, deleteProject } = useDemoStore();
  const [editingId, setEditingId] = useState<string | 'new' | null>(null);
  const [form, setForm] = useState<ProjectFormState>(emptyProjectForm);
  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const openCreate = () => {
    setForm(emptyProjectForm());
    setEditingId('new');
  };

  const openEdit = (project: ProjectItem) => {
    setForm(projectToForm(project));
    setEditingId(project.id);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const galleryList = form.galleryUrls
      .split('\n')
      .map((u) => u.trim())
      .filter(Boolean);

    const payload: Omit<ProjectItem, 'id'> = {
      slug: slugify(form.slug || form.titleEn) || `project-${Date.now()}`,
      title: { en: form.titleEn.trim(), ar: form.titleAr.trim() },
      category: { en: form.categoryEn.trim(), ar: form.categoryAr.trim() },
      sector: form.sector,
      location: { en: form.locationEn.trim(), ar: form.locationAr.trim() },
      status: form.status,
      year: form.year.trim() || undefined,
      startDate: form.startDate.trim() || undefined,
      completionDate: form.completionDate.trim() || undefined,
      clientName: form.clientName.trim() || undefined,
      clientType:
        form.clientTypeEn.trim() || form.clientTypeAr.trim()
          ? { en: form.clientTypeEn.trim(), ar: form.clientTypeAr.trim() }
          : undefined,
      summary: { en: form.summaryEn.trim(), ar: form.summaryAr.trim() },
      scope: {
        en: form.scopeEn
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        ar: form.scopeAr
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      },
      image: form.image.trim() || '/images/hero/hero-construction-site.jpg',
      gallery: galleryList.length > 0 ? galleryList : undefined,
      beforeImage: form.beforeImage.trim() || undefined,
      afterImage: form.afterImage.trim() || undefined,
      featured: form.featured,
      isCaseStudy: form.isCaseStudy,
    };

    setIsSaving(true);
    try {
      if (editingId === 'new') {
        await addProject(payload);
        showToast(`Published project "${payload.title.en}" to live portfolio.`);
      } else if (editingId) {
        await updateProject(editingId, payload);
        showToast(`Updated project "${payload.title.en}".`);
      }
      setEditingId(null);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save project.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (project: ProjectItem) => {
    setBusyId(project.id);
    try {
      await deleteProject(project.id);
      if (editingId === project.id) setEditingId(null);
      showToast(`Removed project "${project.title.en}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete project.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="Projects Portfolio"
        description="Starts empty by default (strict no-fabrication policy). Add verified projects with sector/status, /images/... or external image URLs, and before/after comparison photos."
        badge={<StatusBadge label={`${state.projects.length} Projects`} tone="navy" />}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-4 py-2 text-xs font-semibold text-white hover:bg-[#061B2C]"
          >
            <Plus className="h-4 w-4 text-[#C49A35]" />
            <span>Add Project</span>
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
              {editingId === 'new' ? 'Add Portfolio Project' : 'Edit Portfolio Project'}
            </h2>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              aria-label="Close project editor"
              className="rounded-sm p-1 text-[#485563] hover:bg-[#F4F5F6] hover:text-[#082840]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-5">
            <BilingualInputPair
              label="Project Title"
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
                  URL Slug
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))}
                  placeholder="e.g. al-waab-villa-renovation"
                  className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 font-mono text-sm text-[#082840]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Sector
                </label>
                <select
                  value={form.sector}
                  onChange={(e) => setForm((prev) => ({ ...prev, sector: e.target.value }))}
                  className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840]"
                >
                  {PROJECT_SECTOR_OPTIONS.map((sec) => (
                    <option key={sec} value={sec}>
                      {sec}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Project Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, status: e.target.value as ProjectStatus }))
                  }
                  className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840]"
                >
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                  <option value="upcoming">Upcoming</option>
                </select>
              </div>
            </div>

            <BilingualInputPair
              label="Category Label"
              enValue={form.categoryEn}
              arValue={form.categoryAr}
              onEnChange={(categoryEn) => setForm((prev) => ({ ...prev, categoryEn }))}
              onArChange={(categoryAr) => setForm((prev) => ({ ...prev, categoryAr }))}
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Year
                </label>
                <input
                  type="text"
                  value={form.year}
                  onChange={(e) => setForm((prev) => ({ ...prev, year: e.target.value }))}
                  placeholder="2026"
                  className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Start Date
                </label>
                <input
                  type="text"
                  value={form.startDate}
                  onChange={(e) => setForm((prev) => ({ ...prev, startDate: e.target.value }))}
                  placeholder="2026-03"
                  className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Completion Date
                </label>
                <input
                  type="text"
                  value={form.completionDate}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, completionDate: e.target.value }))
                  }
                  placeholder="2026-09 or Ongoing"
                  className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Client Name (Optional)
                </label>
                <input
                  type="text"
                  value={form.clientName}
                  onChange={(e) => setForm((prev) => ({ ...prev, clientName: e.target.value }))}
                  placeholder="Optional / Confidential"
                  className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840]"
                />
              </div>
            </div>

            <BilingualInputPair
              label="Project Summary"
              multiline
              rows={3}
              enValue={form.summaryEn}
              arValue={form.summaryAr}
              onEnChange={(summaryEn) => setForm((prev) => ({ ...prev, summaryEn }))}
              onArChange={(summaryAr) => setForm((prev) => ({ ...prev, summaryAr }))}
              required
            />

            <BilingualInputPair
              label="Scope of Works (one per line)"
              multiline
              rows={3}
              enValue={form.scopeEn}
              arValue={form.scopeAr}
              onEnChange={(scopeEn) => setForm((prev) => ({ ...prev, scopeEn }))}
              onArChange={(scopeAr) => setForm((prev) => ({ ...prev, scopeAr }))}
            />

            <ImagePickerField
              label="Primary Cover Image"
              helperText="Enter an https:// URL or select a local /images/... asset"
              value={form.image}
              onChange={(image) => setForm((prev) => ({ ...prev, image }))}
            />

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                Gallery Image URLs (one URL or /images/... path per line)
              </label>
              <textarea
                rows={3}
                value={form.galleryUrls}
                onChange={(e) => setForm((prev) => ({ ...prev, galleryUrls: e.target.value }))}
                placeholder="/images/services/building-construction.jpg&#10;/images/services/masonry-plastering.jpg"
                className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 font-mono text-xs text-[#082840]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] p-4 md:grid-cols-2">
              <ImagePickerField
                label="Before Image URL (Optional)"
                value={form.beforeImage}
                onChange={(beforeImage) => setForm((prev) => ({ ...prev, beforeImage }))}
                placeholder="/images/services/masonry-plastering.jpg"
              />
              <ImagePickerField
                label="After Image URL (Optional)"
                value={form.afterImage}
                onChange={(afterImage) => setForm((prev) => ({ ...prev, afterImage }))}
                placeholder="/images/services/painting-tiles.jpg"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#082840]">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                  className="h-4 w-4 rounded border-[#DCE2E8]"
                />
                <span>Featured on Homepage</span>
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#082840]">
                <input
                  type="checkbox"
                  checked={form.isCaseStudy}
                  onChange={(e) => setForm((prev) => ({ ...prev, isCaseStudy: e.target.checked }))}
                  className="h-4 w-4 rounded border-[#DCE2E8]"
                />
                <span>Mark as Case Study</span>
              </label>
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
                      ? 'Publish Project'
                      : 'Save Project'}
                </span>
              </button>
            </div>
          </div>
        </form>
      ) : null}

      {state.projects.length === 0 ? (
        <EmptyModuleState
          icon={<FolderKanban className="h-6 w-6" />}
          title="No Projects Added Yet"
          description="Shams Al Diyar Contracting follows a strict no-fabrication policy. The portfolio remains empty until management adds confirmed projects."
          action={
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-4 py-2 text-xs font-semibold text-white hover:bg-[#061B2C]"
            >
              <Plus className="h-4 w-4 text-[#C49A35]" />
              <span>Add First Project</span>
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {state.projects.map((project) => {
            const isBusy = busyId === project.id;
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-sm border border-[#DCE2E8] bg-white p-4"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <div className="h-16 w-24 shrink-0 overflow-hidden rounded-sm border border-[#DCE2E8] bg-[#F4F5F6]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={project.title.en}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <StatusBadge
                          label={project.status}
                          tone={
                            project.status === 'completed'
                              ? 'green'
                              : project.status === 'ongoing'
                                ? 'gold'
                                : 'navy'
                          }
                        />
                        <StatusBadge label={project.sector} tone="slate" />
                      </div>
                      <h3 className="mt-1.5 truncate text-sm font-bold text-[#082840]">
                        {project.title.en}
                      </h3>
                      <p dir="rtl" className="truncate text-xs text-[#485563]">
                        {project.title.ar}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-2 text-xs text-[#485563]">{project.summary.en}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-[#485563]">
                    <span>Location: {project.location.en}</span>
                    <span className="inline-flex items-center gap-1">
                      <Images className="h-3.5 w-3.5 text-[#C49A35]" />
                      {(project.gallery?.length ?? 0)} gallery photos
                    </span>
                    {project.beforeImage && project.afterImage ? (
                      <StatusBadge label="Before/After Ready" tone="navy" />
                    ) : null}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#F4F5F6] pt-3">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => openEdit(project)}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#082840] hover:border-[#082840]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleDelete(project)}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:border-rose-300 hover:bg-rose-50 disabled:opacity-60"
                  >
                    {isBusy ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="h-3.5 w-3.5" />
                    )}
                    <span>Delete</span>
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
