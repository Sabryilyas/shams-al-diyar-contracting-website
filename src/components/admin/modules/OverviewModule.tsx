'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  FolderKanban,
  Inbox,
  Lock,
  Mail,
  Megaphone,
  MessageSquareQuote,
  RotateCcw,
  Server,
  ShieldAlert,
  UserCheck,
  Wrench,
} from 'lucide-react';
import type { AdminModuleId } from '@/components/admin/admin-types';
import { formatAdminDate } from '@/components/admin/admin-types';
import { ModuleHeader, SaveToast, StatusBadge } from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';
import { BACKEND_API_ROUTES } from '@/lib/integration-contracts';

export function OverviewModule({
  onNavigate,
}: {
  onNavigate: (moduleId: AdminModuleId) => void;
}) {
  const { state, publishedServices, pendingServices, resetDemoData } = useDemoStore();
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openVacanciesCount = state.vacancies.filter((v) => v.isOpen).length;
  const newQuotationsCount = state.quotationRequests.filter((q) => q.status === 'new').length;
  const newEnquiriesCount = state.contactEnquiries.filter((e) => e.status === 'new').length;
  const submittedAppsCount = state.jobApplications.filter((a) => a.status === 'submitted').length;
  const activeBannersCount = state.banners.filter((b) => b.active).length;

  const kpiCards: {
    label: string;
    value: number;
    sublabel: string;
    moduleId: AdminModuleId;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      label: 'Published Services',
      value: publishedServices.length,
      sublabel: `${pendingServices.length} pending management approval`,
      moduleId: 'services',
      icon: Wrench,
    },
    {
      label: 'Projects in Portfolio',
      value: state.projects.length,
      sublabel:
        state.projects.length === 0
          ? 'Empty by default (no fabricated projects)'
          : `${state.projects.filter((p) => p.status === 'completed').length} completed, ${state.projects.filter((p) => p.status === 'ongoing').length} ongoing`,
      moduleId: 'projects',
      icon: FolderKanban,
    },
    {
      label: 'Open Job Vacancies',
      value: openVacanciesCount,
      sublabel: `${state.vacancies.length} total configured`,
      moduleId: 'vacancies',
      icon: Briefcase,
    },
    {
      label: 'Quotation Requests',
      value: state.quotationRequests.length,
      sublabel: `${newQuotationsCount} awaiting review`,
      moduleId: 'quotations',
      icon: FileSpreadsheet,
    },
    {
      label: 'Job Applications',
      value: state.jobApplications.length,
      sublabel: `${submittedAppsCount} newly submitted (CV binaries redacted)`,
      moduleId: 'applications',
      icon: UserCheck,
    },
    {
      label: 'Customer Enquiries',
      value: state.contactEnquiries.length,
      sublabel: `${newEnquiriesCount} unread / new`,
      moduleId: 'enquiries',
      icon: Inbox,
    },
    {
      label: 'Testimonials',
      value: state.testimonials.length,
      sublabel: `${state.testimonials.filter((t) => t.visible).length} visible on site`,
      moduleId: 'testimonials',
      icon: MessageSquareQuote,
    },
    {
      label: 'Active Banners',
      value: activeBannersCount,
      sublabel: `${state.banners.length} total banners configured`,
      moduleId: 'banners',
      icon: Megaphone,
    },
  ];

  const handleReset = () => {
    resetDemoData();
    setConfirmingReset(false);
    setToastMessage('DemoStore restored to clean official seed defaults.');
    setTimeout(() => setToastMessage(null), 4000);
  };

  const integrationPillars = [
    {
      title: 'Authentication Provider',
      contract: 'AuthProviderContract',
      endpoint: BACKEND_API_ROUTES.auth.signIn,
      icon: Lock,
      status: 'Contract Ready',
      detail: 'No live login wall in Demo Mode; ready for NextAuth / Clerk RBAC sessions.',
    },
    {
      title: 'Database Repository',
      contract: 'DatabaseRepositoryContract',
      endpoint: BACKEND_API_ROUTES.cms.services,
      icon: Database,
      status: 'Contract Ready',
      detail: 'Typed CRUD contracts for Services, Projects, Vacancies, Site & SEO settings.',
    },
    {
      title: 'Object File Storage (CVs & Drawings)',
      contract: 'FileStorageContract',
      endpoint: BACKEND_API_ROUTES.storage.uploadCv,
      icon: Server,
      status: 'Contract Ready',
      detail: 'Demo mode strips CV binaries & stores metadata only; ready for S3/R2 signed URLs.',
    },
    {
      title: 'Transactional Email Alerts',
      contract: 'EmailNotificationContract',
      endpoint: BACKEND_API_ROUTES.submissions.quotations,
      icon: Mail,
      status: 'Contract Ready',
      detail: 'No emails sent in demo; ready for SMTP / Resend templates on quote & career forms.',
    },
  ];

  return (
    <div>
      <ModuleHeader
        title="Executive Overview"
        description="Real-time metrics computed directly from your browser's local DemoStore state. Edits made here reflect immediately across the public bilingual website."
        badge={<StatusBadge label={`Last updated: ${formatAdminDate(state.lastUpdatedAt)}`} tone="slate" />}
        actions={
          !confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-2 rounded-sm border border-rose-300 bg-white px-3.5 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Demo Data</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-sm border border-rose-300 bg-rose-50 px-3 py-1.5">
              <span className="text-xs font-semibold text-rose-900">Restore defaults?</span>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-sm bg-rose-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-800"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1 text-xs font-medium text-[#485563] hover:text-[#082840]"
              >
                Cancel
              </button>
            </div>
          )
        }
      />

      <SaveToast message={toastMessage} />

      {/* KPI Grid — 100% Live DemoStore Counts */}
      <section aria-label="Live DemoStore KPIs" className="mb-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpiCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.label}
                type="button"
                onClick={() => onNavigate(card.moduleId)}
                className="group flex flex-col justify-between rounded-sm border border-[#DCE2E8] bg-white p-5 text-left transition-all hover:border-[#C49A35] hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#485563]">
                      {card.label}
                    </p>
                    <p className="mt-2 text-3xl font-bold tabular-nums text-[#082840]">
                      {card.value}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F4F5F6] text-[#082840] transition-colors group-hover:bg-[#082840] group-hover:text-[#C49A35]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#F4F5F6] pt-3 text-xs text-[#485563]">
                  <span className="truncate">{card.sublabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#C49A35] transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Actions & Verification Links */}
      <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-sm border border-[#DCE2E8] bg-white p-5 lg:col-span-2">
          <h2 className="text-base font-bold text-[#082840]">Quick Management Actions</h2>
          <p className="mt-1 text-xs text-[#485563]">
            Jump directly to common editorial workflows or test public form synchronization.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onNavigate('website-content')}
              className="flex items-center justify-between rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-3.5 py-2.5 text-left text-xs font-semibold text-[#082840] hover:border-[#082840]"
            >
              <span>Edit Homepage & About Copy (EN/AR)</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#C49A35]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="flex items-center justify-between rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-3.5 py-2.5 text-left text-xs font-semibold text-[#082840] hover:border-[#082840]"
            >
              <span>Approve / Publish Pending Services</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#C49A35]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="flex items-center justify-between rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-3.5 py-2.5 text-left text-xs font-semibold text-[#082840] hover:border-[#082840]"
            >
              <span>Add First Portfolio Project</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#C49A35]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('vacancies')}
              className="flex items-center justify-between rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-3.5 py-2.5 text-left text-xs font-semibold text-[#082840] hover:border-[#082840]"
            >
              <span>Publish a Job Vacancy</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#C49A35]" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DCE2E8] pt-4 text-xs">
            <span className="font-semibold text-[#082840]">Test Live Sync:</span>
            <Link
              href={`/${state.locale}/request-quote`}
              className="rounded-sm bg-[#082840] px-2.5 py-1 font-medium text-white hover:bg-[#061B2C]"
            >
              Submit Demo Quote
            </Link>
            <Link
              href={`/${state.locale}/careers`}
              className="rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1 font-medium text-[#082840] hover:border-[#082840]"
            >
              Submit Demo Application
            </Link>
            <Link
              href={`/${state.locale}/contact`}
              className="rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1 font-medium text-[#082840] hover:border-[#082840]"
            >
              Submit Demo Enquiry
            </Link>
          </div>
        </div>

        {/* Security & Privacy Notice */}
        <div className="rounded-sm border border-[#C49A35]/40 bg-[#082840] p-5 text-white">
          <div className="flex items-center gap-2 text-[#C49A35]">
            <ShieldAlert className="h-5 w-5" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Demo Privacy Safeguards
            </h2>
          </div>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-white/85">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span>
                Raw CV files are validated in-memory only and never persisted to disk or localStorage.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span>
                Applicant emails and phone numbers are masked automatically before saving locally.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span>
                No fabricated projects, vacancies, testimonials, CR numbers, or ISO badges are seeded.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Backend Integration Readiness Summary */}
      <section className="rounded-sm border border-[#DCE2E8] bg-white p-5 sm:p-6">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-[#082840]">Backend Integration Readiness</h2>
            <p className="text-xs text-[#485563]">
              Defined in <code className="rounded bg-[#F4F5F6] px-1.5 py-0.5">src/lib/integration-contracts.ts</code> for seamless server handover when{' '}
              <code className="rounded bg-[#F4F5F6] px-1.5 py-0.5">DEMO_MODE</code> is disabled.
            </p>
          </div>
          <StatusBadge label="DEMO_MODE = true" tone="gold" />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {integrationPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.contract}
                className="rounded-sm border border-[#DCE2E8] bg-[#F4F5F6]/60 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#082840] text-[#C49A35]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#082840]">{pillar.title}</h3>
                      <p className="font-mono text-[11px] text-[#485563]">{pillar.contract}</p>
                    </div>
                  </div>
                  <StatusBadge label={pillar.status} tone="navy" />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#485563]">{pillar.detail}</p>
                <p className="mt-2 font-mono text-[11px] text-[#082840]">
                  Target Route: {pillar.endpoint}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
