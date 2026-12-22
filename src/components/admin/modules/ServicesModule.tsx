'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit3,
  Loader2,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  SERVICE_ICON_OPTIONS,
  slugify,
} from '@/components/admin/admin-types';
import {
  BilingualInputPair,
  ImagePickerField,
  ModuleHeader,
  SaveToast,
  StatusBadge,
} from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import type { ServiceItem, ServiceStatus } from '@/types';

interface ServiceFormState {
  slug: string;
  order: number;
  titleEn: string;
  titleAr: string;
  categoryEn: string;
  categoryAr: string;
  shortEn: string;
  shortAr: string;
  fullEn: string;
  fullAr: string;
  deliverablesEn: string;
  deliverablesAr: string;
  image: string;
  iconName: string;
  status: ServiceStatus;
  featured: boolean;
}

function emptyServiceForm(nextOrder: number): ServiceFormState {
  return {
    slug: '',
    order: nextOrder,
    titleEn: '',
    titleAr: '',
    categoryEn: 'Core Civil & Structural',
    categoryAr: 'الأعمال المدنية والإنشائية',
    shortEn: '',
    shortAr: '',
    fullEn: '',
    fullAr: '',
    deliverablesEn: '',
    deliverablesAr: '',
    image: '/images/services/building-construction.jpg',
    iconName: 'Building2',
    status: 'pending_approval',
    featured: false,
  };
}

function serviceToForm(s: ServiceItem): ServiceFormState {
  return {
    slug: s.slug,
    order: s.order,
    titleEn: s.title.en,
    titleAr: s.title.ar,
    categoryEn: s.category.en,
    categoryAr: s.category.ar,
    shortEn: s.shortDescription.en,
    shortAr: s.shortDescription.ar,
    fullEn: s.fullDescription.en,
    fullAr: s.fullDescription.ar,
    deliverablesEn: s.deliverables.en.join('\n'),
    deliverablesAr: s.deliverables.ar.join('\n'),
    image: s.image,
    iconName: s.iconName,
    status: s.status,
    featured: Boolean(s.featured),
  };
}

export function ServicesModule() {
  const {
    state,
    publishedServices,
    pendingServices,
    addService,
    updateService,
    deleteService,
    setServiceStatus,
  } = useDemoStore();

  const [filterStatus, setFilterStatus] = useState<'all' | ServiceStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | 'new' | null>(null);
  const [form, setForm] = useState<ServiceFormState>(() => emptyServiceForm(state.services.length + 1));
  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const filteredServices = useMemo(() => {
    return state.services.filter((service) => {
      if (filterStatus !== 'all' && service.status !== filterStatus) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        service.title.en.toLowerCase().includes(q) ||
        service.title.ar.toLowerCase().includes(q) ||
        service.slug.toLowerCase().includes(q) ||
        service.category.en.toLowerCase().includes(q)
      );
    });
  }, [state.services, filterStatus, searchQuery]);

  const openCreate = () => {
    setForm(emptyServiceForm(state.services.length + 1));
    setEditingId('new');
  };

  const openEdit = (service: ServiceItem) => {
    setForm(serviceToForm(service));
    setEditingId(service.id);
  };

  const handleToggleStatus = async (service: ServiceItem) => {
    const nextStatus: ServiceStatus =
      service.status === 'published' ? 'pending_approval' : 'published';
    setBusyId(service.id);
    try {
      await setServiceStatus(service.id, nextStatus);
      showToast(
        `"${service.title.en}" moved to ${
          nextStatus === 'published' ? 'Published' : 'Pending Management Approval'
        }.`
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update service status.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const resolvedSlug = slugify(form.slug || form.titleEn) || `service-${Date.now()}`;
    const payload = {
      slug: resolvedSlug,
      order: Number(form.order) || 1,
      title: { en: form.titleEn.trim(), ar: form.titleAr.trim() },
      category: { en: form.categoryEn.trim(), ar: form.categoryAr.trim() },
      shortDescription: { en: form.shortEn.trim(), ar: form.shortAr.trim() },
      fullDescription: {
        en: form.fullEn.trim() || form.shortEn.trim(),
        ar: form.fullAr.trim() || form.shortAr.trim(),
      },
      deliverables: {
        en: form.deliverablesEn
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
        ar: form.deliverablesAr
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
      },
      image: form.image.trim() || '/images/services/building-construction.jpg',
      iconName: form.iconName,
      status: form.status,
      featured: form.featured,
    };

    setIsSaving(true);
    try {
      if (editingId === 'new') {
        await addService(payload);
        showToast(`Added service "${payload.title.en}".`);
      } else if (editingId) {
        await updateService(editingId, payload);
        showToast(`Updated service "${payload.title.en}".`);
      }
      setEditingId(null);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save service.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (service: ServiceItem) => {
    setBusyId(service.id);
    try {
      await deleteService(service.id);
      if (editingId === service.id) setEditingId(null);
      showToast(`Deleted service "${service.title.en}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete service.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="Services Catalogue"
        description="Manage the 12 confirmed Company Profile services (published) and 6 broader brief templates (pending_approval). Toggle approval status or add new services."
        badge={
          <div className="flex items-center gap-1.5">
            <StatusBadge label={`${publishedServices.length} Published`} tone="green" />
            <StatusBadge label={`${pendingServices.length} Pending Approval`} tone="amber" />
          </div>
        }
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-sm bg-[#082840] px-4 py-2 text-xs font-semibold text-white hover:bg-[#061B2C]"
          >
            <Plus className="h-4 w-4 text-[#C49A35]" />
            <span>Add Service</span>
          </button>
        }
      />

      <SaveToast message={toast?.message ?? null} tone={toast?.tone ?? 'success'} />

      {/* Editor Drawer / Card */}
      {editingId ? (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="mb-6 rounded-sm border-2 border-[#082840] bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#DCE2E8] pb-3">
            <h2 className="text-base font-bold text-[#082840]">
              {editingId === 'new' ? 'Create New Service' : 'Edit Service'}
            </h2>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              aria-label="Close service editor"
              className="rounded-sm p-1 text-[#485563] hover:bg-[#F4F5F6] hover:text-[#082840]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-5">
            <BilingualInputPair
              label="Service Title"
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))}
                  placeholder="e.g. building-construction"
                  className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 font-mono text-sm text-[#082840]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Order
                </label>
                <input
                  type="number"
                  min={1}
                  value={form.order}
                  onChange={(e) => setForm((prev) => ({ ...prev, order: Number(e.target.value) }))}
                  className="w-full rounded-sm border border-[#DCE2E8] px-3 py-2 text-sm text-[#082840]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Icon
                </label>
                <select
                  value={form.iconName}
                  onChange={(e) => setForm((prev) => ({ ...prev, iconName: e.target.value }))}
                  className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840]"
                >
                  {SERVICE_ICON_OPTIONS.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <BilingualInputPair
              label="Service Category"
              enValue={form.categoryEn}
              arValue={form.categoryAr}
              onEnChange={(categoryEn) => setForm((prev) => ({ ...prev, categoryEn }))}
              onArChange={(categoryAr) => setForm((prev) => ({ ...prev, categoryAr }))}
              required
            />

            <BilingualInputPair
              label="Short Description"
              multiline
              rows={2}
              enValue={form.shortEn}
              arValue={form.shortAr}
              onEnChange={(shortEn) => setForm((prev) => ({ ...prev, shortEn }))}
              onArChange={(shortAr) => setForm((prev) => ({ ...prev, shortAr }))}
              required
            />

            <BilingualInputPair
              label="Full Description"
              multiline
              rows={3}
              enValue={form.fullEn}
              arValue={form.fullAr}
              onEnChange={(fullEn) => setForm((prev) => ({ ...prev, fullEn }))}
              onArChange={(fullAr) => setForm((prev) => ({ ...prev, fullAr }))}
            />

            <BilingualInputPair
              label="Deliverables (one per line)"
              multiline
              rows={4}
              helperText="Each line renders as a scope bullet"
              enValue={form.deliverablesEn}
              arValue={form.deliverablesAr}
              onEnChange={(deliverablesEn) => setForm((prev) => ({ ...prev, deliverablesEn }))}
              onArChange={(deliverablesAr) => setForm((prev) => ({ ...prev, deliverablesAr }))}
            />

            <ImagePickerField
              label="Service Image"
              value={form.image}
              onChange={(image) => setForm((prev) => ({ ...prev, image }))}
            />

            <div className="grid grid-cols-1 gap-4 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] p-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#082840]">
                  Publication Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, status: e.target.value as ServiceStatus }))
                  }
                  className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840]"
                >
                  <option value="published">published — Confirmed Scope</option>
                  <option value="pending_approval">
                    pending_approval — Awaiting Management Approval
                  </option>
                </select>
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#082840]">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                    className="h-4 w-4 rounded border-[#DCE2E8] text-[#082840]"
                  />
                  <span>Featured on Homepage</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setEditingId(null)}
                className="rounded-sm border border-[#DCE2E8] bg-white px-4 py-2 text-xs font-semibold text-[#485563] hover:text-[#082840]"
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
                      ? 'Create Service'
                      : 'Save Service Changes'}
                </span>
              </button>
            </div>
          </div>
        </form>
      ) : null}

      {/* Filter Toolbar */}
      <div className="mb-4 flex flex-col gap-3 rounded-sm border border-[#DCE2E8] bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 'published', 'pending_approval'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilterStatus(status)}
              className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                filterStatus === status
                  ? 'bg-[#082840] text-white'
                  : 'bg-[#F4F5F6] text-[#485563] hover:text-[#082840]'
              }`}
            >
              {status === 'all'
                ? `All (${state.services.length})`
                : status === 'published'
                  ? `Published (${publishedServices.length})`
                  : `Pending Approval (${pendingServices.length})`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#485563]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter services..."
            aria-label="Filter services"
            className="w-full rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] py-1.5 pl-9 pr-3 text-xs text-[#082840] focus:border-[#082840] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Services Table */}
      <div className="overflow-hidden rounded-sm border border-[#DCE2E8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCE2E8] bg-[#F4F5F6] text-[11px] font-bold uppercase tracking-wider text-[#082840]">
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Service (EN / AR)</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE2E8]">
              {filteredServices.map((service) => {
                const isBusy = busyId === service.id;
                return (
                  <tr key={service.id} className="hover:bg-[#F4F5F6]/50">
                    <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#485563]">
                      {String(service.order).padStart(2, '0')}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-14 shrink-0 overflow-hidden rounded-sm border border-[#DCE2E8] bg-[#F4F5F6]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={service.image}
                            alt={service.title.en}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="font-semibold text-[#082840]">{service.title.en}</p>
                            {service.featured ? (
                              <Star
                                className="h-3.5 w-3.5 fill-[#C49A35] text-[#C49A35]"
                                aria-label="Featured"
                              />
                            ) : null}
                          </div>
                          <p dir="rtl" className="text-xs text-[#485563]">
                            {service.title.ar}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#485563]">
                      <p>{service.category.en}</p>
                      <p className="font-mono text-[11px] text-[#485563]/70">/{service.slug}</p>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleToggleStatus(service)}
                        title="Click to toggle published vs pending_approval"
                        className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80 disabled:opacity-50"
                      >
                        {service.status === 'published' ? (
                          <StatusBadge label="published" tone="green" />
                        ) : (
                          <StatusBadge label="pending_approval" tone="amber" />
                        )}
                        {isBusy ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#082840]" />
                        ) : service.status === 'published' ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                        ) : (
                          <Clock className="h-3.5 w-3.5 text-amber-700" />
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => openEdit(service)}
                          aria-label={`Edit ${service.title.en}`}
                          className="rounded-sm border border-[#DCE2E8] bg-white p-1.5 text-[#082840] hover:border-[#082840]"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDelete(service)}
                          aria-label={`Delete ${service.title.en}`}
                          className="rounded-sm border border-[#DCE2E8] bg-white p-1.5 text-rose-700 hover:border-rose-300 hover:bg-rose-50 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredServices.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-xs text-[#485563]">
                    No services match the current filter.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
