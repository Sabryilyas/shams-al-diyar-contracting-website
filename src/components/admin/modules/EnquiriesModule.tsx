'use client';

import React, { useMemo, useState } from 'react';
import { Inbox, Loader2, Trash2 } from 'lucide-react';
import { formatAdminDate } from '@/components/admin/admin-types';
import {
  EmptyModuleState,
  ModuleHeader,
  SaveToast,
  StatusBadge,
  type BadgeTone,
} from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import type { ContactEnquiryRecord, EnquiryStatus } from '@/types';

const STATUS_TONES: Record<EnquiryStatus, BadgeTone> = {
  new: 'gold',
  responded: 'green',
  archived: 'slate',
};

export function EnquiriesModule() {
  const { state, updateEnquiryStatus, deleteSubmission } = useDemoStore();
  const [filterStatus, setFilterStatus] = useState<'all' | EnquiryStatus>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const filtered = useMemo(() => {
    if (filterStatus === 'all') return state.contactEnquiries;
    return state.contactEnquiries.filter((e) => e.status === filterStatus);
  }, [state.contactEnquiries, filterStatus]);

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    setBusyId(id);
    try {
      await updateEnquiryStatus(id, status);
      showToast(`Enquiry marked as "${status}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update enquiry status.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (enq: ContactEnquiryRecord) => {
    setBusyId(enq.id);
    try {
      await deleteSubmission('enquiry', enq.id);
      showToast(`Deleted enquiry "${enq.subject}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete enquiry.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="Customer Enquiries"
        description="View general contact enquiries submitted from /[lang]/contact and track response status."
        badge={<StatusBadge label={`${state.contactEnquiries.length} Enquiries`} tone="navy" />}
      />

      <SaveToast message={toast?.message ?? null} tone={toast?.tone ?? 'success'} />

      <div className="mb-4 flex flex-wrap items-center gap-1.5 rounded-sm border border-[#DCE2E8] bg-white p-3">
        {(['all', 'new', 'responded', 'archived'] as const).map((status) => (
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
              ? `All (${state.contactEnquiries.length})`
              : `${status} (${state.contactEnquiries.filter((e) => e.status === status).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyModuleState
          icon={<Inbox className="h-6 w-6" />}
          title="No Customer Enquiries Yet"
          description="General enquiries submitted via /en/contact or /ar/contact will appear here."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((enq) => {
            const isBusy = busyId === enq.id;
            return (
              <article
                key={enq.id}
                className="rounded-sm border border-[#DCE2E8] bg-white p-4 sm:p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-[#082840]">{enq.subject}</h3>
                      <StatusBadge label={enq.status} tone={STATUS_TONES[enq.status]} />
                      {enq.preferredChannel ? (
                        <StatusBadge label={`Prefers: ${enq.preferredChannel}`} tone="slate" />
                      ) : null}
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#485563]">
                      <span>From: {enq.name}</span>
                      <span>Email: {enq.email}</span>
                      {enq.phone ? <span>Phone: {enq.phone}</span> : null}
                      <span>Received: {formatAdminDate(enq.submittedAt)}</span>
                    </div>
                    <p className="mt-2 rounded-sm bg-[#F4F5F6] p-3 text-xs leading-relaxed text-[#082840]">
                      {enq.message}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#485563]">
                        Status
                      </label>
                      <select
                        aria-label={`Status for enquiry ${enq.subject}`}
                        disabled={isBusy}
                        value={enq.status}
                        onChange={(e) =>
                          void handleStatusChange(enq.id, e.target.value as EnquiryStatus)
                        }
                        className="rounded-sm border border-[#DCE2E8] bg-white px-3 py-1.5 text-xs font-semibold text-[#082840] disabled:opacity-60"
                      >
                        <option value="new">New</option>
                        <option value="responded">Responded</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleDelete(enq)}
                      aria-label={`Delete enquiry ${enq.subject}`}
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
