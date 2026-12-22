'use client';

import React, { useMemo, useState } from 'react';
import { Download, FileText, Loader2, Trash2, UserCheck } from 'lucide-react';
import { formatAdminDate, formatBytes } from '@/components/admin/admin-types';
import {
  EmptyModuleState,
  ModuleHeader,
  SaveToast,
  StatusBadge,
  type BadgeTone,
} from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import type { ApplicationStatus, JobApplicationRecord } from '@/types';

const STATUS_TONES: Record<ApplicationStatus, BadgeTone> = {
  submitted: 'gold',
  under_review: 'navy',
  shortlisted: 'green',
  archived: 'slate',
};

export function ApplicationsModule() {
  const { state, updateApplicationStatus, deleteSubmission } = useDemoStore();
  const [filterStatus, setFilterStatus] = useState<'all' | ApplicationStatus>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 4000);
  };

  const filtered = useMemo(() => {
    if (filterStatus === 'all') return state.jobApplications;
    return state.jobApplications.filter((app) => app.status === filterStatus);
  }, [state.jobApplications, filterStatus]);

  const handleStatusChange = async (id: string, status: ApplicationStatus) => {
    setBusyId(id);
    try {
      await updateApplicationStatus(id, status);
      showToast(`Application status updated to "${status.replace('_', ' ')}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update application status.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (app: JobApplicationRecord) => {
    setBusyId(app.id);
    try {
      await deleteSubmission('application', app.id);
      showToast(`Deleted application from "${app.applicantName}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete application.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="Job Applications"
        description="Review candidate submissions, download uploaded CVs, and manage recruitment pipeline stages."
        badge={<StatusBadge label={`${state.jobApplications.length} Submissions`} tone="navy" />}
      />

      <SaveToast message={toast?.message ?? null} tone={toast?.tone ?? 'success'} />

      <div className="mb-4 flex flex-wrap items-center gap-1.5 rounded-sm border border-[#DCE2E8] bg-white p-3">
        {(['all', 'submitted', 'under_review', 'shortlisted', 'archived'] as const).map(
          (status) => (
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
                ? `All (${state.jobApplications.length})`
                : `${status.replace('_', ' ')} (${
                    state.jobApplications.filter((a) => a.status === status).length
                  })`}
            </button>
          )
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyModuleState
          icon={<UserCheck className="h-6 w-6" />}
          title="No Job Applications Recorded"
          description="Candidate applications submitted via /en/careers or /ar/careers will appear here with downloadable CVs."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((app) => {
            const isBusy = busyId === app.id;
            return (
              <article
                key={app.id}
                className="rounded-sm border border-[#DCE2E8] bg-white p-4 sm:p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-[#082840]">{app.applicantName}</h3>
                      <StatusBadge
                        label={app.status.replace('_', ' ')}
                        tone={STATUS_TONES[app.status]}
                      />
                    </div>
                    <p className="text-xs font-semibold text-[#082840]">
                      Position: {app.vacancyTitle}
                      {app.department ? ` • Dept: ${app.department}` : ''}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#485563]">
                      <span>Email: {app.email}</span>
                      <span>Phone: {app.phone}</span>
                      {app.whatsapp ? <span>WhatsApp: {app.whatsapp}</span> : null}
                      {app.nationality ? <span>Nationality: {app.nationality}</span> : null}
                      <span>Experience: {app.yearsExperience} yrs</span>
                      <span>Location: {app.currentLocation}</span>
                    </div>
                    {app.qualifications ? (
                      <p className="text-xs text-[#485563]">
                        <strong className="text-[#082840]">Qualifications:</strong>{' '}
                        {app.qualifications}
                      </p>
                    ) : null}
                    {app.coverNote ? (
                      <p className="rounded-sm bg-[#F4F5F6] p-2.5 text-xs text-[#485563]">
                        {app.coverNote}
                      </p>
                    ) : null}
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#485563]">
                      {app.cvAttachmentId ? (
                        <a
                          href={`/api/admin/attachments/${encodeURIComponent(app.cvAttachmentId)}`}
                          download={app.cvFileName || true}
                          className="inline-flex items-center gap-1.5 rounded-sm border border-[#082840] bg-[#082840] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#061B2C]"
                        >
                          <Download className="h-3.5 w-3.5 text-[#C49A35]" />
                          <span>
                            Download CV
                            {app.cvFileName
                              ? ` (${app.cvFileName}${app.cvFileSizeBytes ? `, ${formatBytes(app.cvFileSizeBytes)}` : ''})`
                              : ''}
                          </span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-2.5 py-1 font-medium text-[#082840]">
                          <FileText className="h-3.5 w-3.5 text-[#C49A35]" />
                          {app.cvFileName
                            ? `${app.cvFileName} (${formatBytes(app.cvFileSizeBytes)})`
                            : 'No CV attached'}
                        </span>
                      )}
                      <span>Submitted: {formatAdminDate(app.submittedAt)}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#485563]">
                        Pipeline Status
                      </label>
                      <select
                        aria-label={`Status for ${app.applicantName}`}
                        disabled={isBusy}
                        value={app.status}
                        onChange={(e) =>
                          void handleStatusChange(app.id, e.target.value as ApplicationStatus)
                        }
                        className="rounded-sm border border-[#DCE2E8] bg-white px-3 py-1.5 text-xs font-semibold text-[#082840] disabled:opacity-60"
                      >
                        <option value="submitted">Submitted</option>
                        <option value="under_review">Under Review</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleDelete(app)}
                      aria-label={`Delete application from ${app.applicantName}`}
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
