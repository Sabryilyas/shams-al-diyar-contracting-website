'use client';

import React, { useMemo, useState } from 'react';
import { Download, FileSpreadsheet, Loader2, Paperclip, Search, Trash2 } from 'lucide-react';
import { formatAdminDate, formatBytes } from '@/components/admin/admin-types';
import {
  EmptyModuleState,
  ModuleHeader,
  SaveToast,
  StatusBadge,
  type BadgeTone,
} from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import type { QuotationRequestRecord, QuotationStatus } from '@/types';

const STATUS_TONES: Record<QuotationStatus, BadgeTone> = {
  new: 'gold',
  reviewing: 'navy',
  quoted: 'green',
  closed: 'slate',
};

export function QuotationsModule() {
  const { state, updateQuotationStatus, deleteSubmission } = useDemoStore();
  const [filterStatus, setFilterStatus] = useState<'all' | QuotationStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const serviceNameMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of state.services) {
      map.set(s.id, s.title.en);
      map.set(s.slug, s.title.en);
    }
    return map;
  }, [state.services]);

  const filtered = useMemo(() => {
    return state.quotationRequests.filter((req) => {
      if (filterStatus !== 'all' && req.status !== filterStatus) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        req.referenceCode.toLowerCase().includes(q) ||
        req.clientName.toLowerCase().includes(q) ||
        (req.contactPerson ?? '').toLowerCase().includes(q) ||
        (req.companyName ?? '').toLowerCase().includes(q) ||
        req.projectLocation.toLowerCase().includes(q)
      );
    });
  }, [state.quotationRequests, filterStatus, searchQuery]);

  const handleStatusChange = async (id: string, refCode: string, status: QuotationStatus) => {
    setBusyId(id);
    try {
      await updateQuotationStatus(id, status);
      showToast(`Quotation ${refCode} updated to "${status}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update quotation status.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (req: QuotationRequestRecord) => {
    setBusyId(req.id);
    try {
      await deleteSubmission('quotation', req.id);
      showToast(`Deleted quotation ${req.referenceCode}.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete quotation.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="Quotation Requests"
        description="Track project quote submissions from /[lang]/request-quote, including reference codes, selected services, and downloadable attachments."
        badge={<StatusBadge label={`${state.quotationRequests.length} Quotations`} tone="navy" />}
      />

      <SaveToast message={toast?.message ?? null} tone={toast?.tone ?? 'success'} />

      <div className="mb-4 flex flex-col gap-3 rounded-sm border border-[#DCE2E8] bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 'new', 'reviewing', 'quoted', 'closed'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilterStatus(status)}
              className={`rounded-sm px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                filterStatus === status
                  ? 'bg-[#082840] text-white'
                  : 'bg-[#F4F5F6] text-[#485563] hover:text-[#082840]'
              }`}
            >
              {status === 'all'
                ? `All (${state.quotationRequests.length})`
                : `${status} (${state.quotationRequests.filter((q) => q.status === status).length})`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#485563]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reference or client..."
            aria-label="Search quotation requests"
            className="w-full rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] py-1.5 pl-9 pr-3 text-xs text-[#082840] focus:border-[#082840] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyModuleState
          icon={<FileSpreadsheet className="h-6 w-6" />}
          title="No Quotation Requests Yet"
          description="Project quotation requests submitted via /en/request-quote or /ar/request-quote will appear here."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((req) => {
            const isBusy = busyId === req.id;
            const hasBinaryAttachments = Boolean(req.attachments && req.attachments.length > 0);
            const hasNamedAttachments = Boolean(
              !hasBinaryAttachments && req.attachmentNames && req.attachmentNames.length > 0
            );

            return (
              <article
                key={req.id}
                className="rounded-sm border border-[#DCE2E8] bg-white p-4 sm:p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-sm bg-[#082840] px-2 py-0.5 font-mono text-xs font-bold text-[#C49A35]">
                        {req.referenceCode}
                      </span>
                      <StatusBadge label={req.status} tone={STATUS_TONES[req.status]} />
                      <span className="text-xs text-[#485563]">
                        {formatAdminDate(req.submittedAt)}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-[#082840]">
                        {req.clientName}
                        {req.companyName ? ` — ${req.companyName}` : ''}
                      </h3>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#485563]">
                        {req.contactPerson ? <span>Contact: {req.contactPerson}</span> : null}
                        <span>Location: {req.projectLocation}</span>
                        <span>Email: {req.email}</span>
                        <span>Phone: {req.phone}</span>
                        {req.whatsapp ? <span>WhatsApp: {req.whatsapp}</span> : null}
                      </div>
                    </div>

                    {/* Selected Services */}
                    <div className="flex flex-wrap gap-1.5">
                      {req.serviceIds.map((srvId) => (
                        <StatusBadge
                          key={srvId}
                          label={serviceNameMap.get(srvId) ?? srvId}
                          tone="slate"
                        />
                      ))}
                    </div>

                    {/* Optional Project Parameters */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#485563]">
                      {req.industrySector ? <span>Sector: {req.industrySector}</span> : null}
                      {req.budgetRange ? <span>Budget: {req.budgetRange}</span> : null}
                      {req.expectedStartDate ? (
                        <span>Target Start: {req.expectedStartDate}</span>
                      ) : null}
                      {req.targetTimeline ? <span>Timeline: {req.targetTimeline}</span> : null}
                      {req.estimatedAreaSqm ? <span>Area: {req.estimatedAreaSqm} sqm</span> : null}
                    </div>

                    <p className="rounded-sm bg-[#F4F5F6] p-3 text-xs leading-relaxed text-[#082840]">
                      {req.scopeDetails}
                    </p>

                    {/* Stored Binary Attachments */}
                    {hasBinaryAttachments ? (
                      <div className="space-y-1.5 pt-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#485563]">
                          Project Attachments
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {req.attachments!.map((att) => (
                            <a
                              key={att.id}
                              href={`/api/admin/attachments/${encodeURIComponent(att.id)}`}
                              download={att.name}
                              className="inline-flex items-center gap-1.5 rounded-sm border border-[#082840] bg-[#082840] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#061B2C]"
                            >
                              <Download className="h-3.5 w-3.5 text-[#C49A35]" />
                              <span>Download {att.name}</span>
                              <span className="text-white/75">
                                ({att.category ? `${att.category}, ` : ''}
                                {formatBytes(att.sizeBytes)})
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    ) : hasNamedAttachments ? (
                      <div className="space-y-1.5 pt-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#485563]">
                          Attachment Details
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {req.attachmentNames!.map((att, idx) => (
                            <span
                              key={`${att.name}-${idx}`}
                              className="inline-flex items-center gap-1.5 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-2.5 py-1 text-xs text-[#082840]"
                            >
                              <Paperclip className="h-3 w-3 text-[#C49A35]" />
                              <span className="font-medium">{att.name}</span>
                              <span className="text-[#485563]">
                                ({att.category}, {formatBytes(att.sizeBytes)})
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#485563]">
                        Workflow Status
                      </label>
                      <select
                        aria-label={`Status for quotation ${req.referenceCode}`}
                        disabled={isBusy}
                        value={req.status}
                        onChange={(e) =>
                          void handleStatusChange(
                            req.id,
                            req.referenceCode,
                            e.target.value as QuotationStatus
                          )
                        }
                        className="rounded-sm border border-[#DCE2E8] bg-white px-3 py-1.5 text-xs font-semibold text-[#082840] disabled:opacity-60"
                      >
                        <option value="new">New</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="quoted">Quoted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleDelete(req)}
                      aria-label={`Delete quotation ${req.referenceCode}`}
                      className="inline-flex items-center justify-center gap-1 rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:border-rose-300 hover:bg-rose-50 disabled:opacity-60"
                    >
                      {isBusy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" />
                      )}
                      <span>Delete</span>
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
