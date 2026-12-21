'use client';

import React, { useMemo, useState } from 'react';
import { FileText, ShieldCheck, UserCheck } from 'lucide-react';
import { formatAdminDate, formatBytes } from '@/components/admin/admin-types';
import {
  EmptyModuleState,
  ModuleHeader,
  SaveToast,
  StatusBadge,
  type BadgeTone,
} from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import type { ApplicationStatus } from '@/types';

const STATUS_TONES: Record<ApplicationStatus, BadgeTone> = {
  submitted: 'gold',
  under_review: 'navy',
  shortlisted: 'green',
  archived: 'slate',
};

export function ApplicationsModule() {
  const { state, updateApplicationStatus } = useDemoStore();
  const [filterStatus, setFilterStatus] = useState<'all' | ApplicationStatus>('all');
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filterStatus === 'all') return state.jobApplications;
    return state.jobApplications.filter((app) => app.status === filterStatus);
  }, [state.jobApplications, filterStatus]);

  const handleStatusChange = (id: string, status: ApplicationStatus) => {
    updateApplicationStatus(id, status);
    setToast(`Application status updated to "${status.replace('_', ' ')}".`);
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <div>
      <ModuleHeader
        title="Job Applications"
        description="Review candidate submissions recorded in browser demo mode and update recruitment pipeline stages."
        badge={<StatusBadge label={`${state.jobApplications.length} Submissions`} tone="navy" />}
      />

      {/* Explicit CV Binary & PII Redaction Notice */}
      <div className="mb-5 flex items-start gap-3 rounded-sm border border-[#C49A35]/40 bg-[#C49A35]/10 px-4 py-3 text-xs text-[#082840]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#082840]" />
        <div>
          <p className="font-bold">Privacy &amp; CV Binary Protection Active</p>
          <p className="mt-0.5 text-[#485563]">
            CV binary files are never persisted in browser storage or transmitted in Demo Mode. Only
            file metadata (filename, MIME type, byte size) and demo-redacted contact masks are shown
            here.
          </p>
        </div>
      </div>

      <SaveToast message={toast} />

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
          description="Submit an application on /en/careers or /ar/careers to test demo-redacted recruitment tracking here."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((app) => (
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
                    {app.isDemoRedacted ? (
                      <StatusBadge label="Demo Redacted" tone="slate" />
                    ) : null}
                  </div>
                  <p className="text-xs font-semibold text-[#082840]">
                    Position: {app.vacancyTitle}
                    {app.department ? ` • Dept: ${app.department}` : ''}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#485563]">
                    <span>Email: {app.email}</span>
                    <span>Phone: {app.phone}</span>
                    {app.whatsapp ? <span>WhatsApp: {app.whatsapp}</span> : null}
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
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-2.5 py-1 font-medium text-[#082840]">
                      <FileText className="h-3.5 w-3.5 text-[#C49A35]" />
                      {app.cvFileName
                        ? `${app.cvFileName} (${formatBytes(app.cvFileSizeBytes)}) — binary not stored`
                        : 'No CV metadata attached'}
                    </span>
                    <span>Submitted: {formatAdminDate(app.submittedAt)}</span>
                  </div>
                </div>

                <div className="shrink-0">
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#485563]">
                    Pipeline Status
                  </label>
                  <select
                    aria-label={`Status for ${app.applicantName}`}
                    value={app.status}
                    onChange={(e) =>
                      handleStatusChange(app.id, e.target.value as ApplicationStatus)
                    }
                    className="rounded-sm border border-[#DCE2E8] bg-white px-3 py-1.5 text-xs font-semibold text-[#082840]"
                  >
                    <option value="submitted">Submitted</option>
                    <option value="under_review">Under Review</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
