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
  Loader2,
  Lock,
  Megaphone,
  MessageSquareQuote,
  RefreshCw,
  Server,
  Shield,
  ShieldCheck,
  UserCheck,
  Wrench,
} from 'lucide-react';
import type { AdminModuleId } from '@/components/admin/admin-types';
import { formatAdminDate } from '@/components/admin/admin-types';
import { ModuleHeader, SaveToast, StatusBadge } from '@/components/admin/AdminFormControls';
import { useDemoStore } from '@/lib/demo-store';

export function OverviewModule({
  onNavigate,
}: {
  onNavigate: (moduleId: AdminModuleId) => void;
}) {
  const {
    state,
    staff,
    publishedServices,
    pendingServices,
    isLoadingAdmin,
    loadAdminOverview,
  } = useDemoStore();
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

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
      sublabel: `${submittedAppsCount} newly submitted`,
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

  const handleRefresh = async () => {
    try {
      await loadAdminOverview();
      setToast({ message: 'Synchronized latest records from PostgreSQL.', tone: 'success' });
      setTimeout(() => setToast(null), 3500);
    } catch (err) {
      setToast({
        message: err instanceof Error ? err.message : 'Failed to refresh PostgreSQL overview.',
        tone: 'error',
      });
      setTimeout(() => setToast(null), 4500);
    }
  };

  const infrastructurePillars = [
    {
      title: 'Supabase Google OAuth & RBAC',
      detail: 'Server-verified Google sign-in with HMAC HTTP-only session cookies and staff role enforcement.',
      endpoint: '/api/auth/session',
      icon: Lock,
      status: 'Active',
    },
    {
      title: 'PostgreSQL CMS & Submissions',
      detail: 'All services, projects, vacancies, banners, settings, SEO, and client submissions persist in PostgreSQL.',
      endpoint: '/api/admin/overview',
      icon: Database,
      status: 'Connected',
    },
    {
      title: 'PostgreSQL Attachment Storage',
      detail: 'CV uploads and quotation drawings are stored in bytea attachments and streamed via authenticated download links.',
      endpoint: '/api/admin/attachments/[id]',
      icon: Server,
      status: 'Active',
    },
    {
      title: 'Authorized Staff Directory',
      detail: `${staff.length} staff member${staff.length === 1 ? '' : 's'} registered with role-based permissions.`,
      endpoint: '/api/admin/staff',
      icon: Shield,
      status: 'Protected',
    },
  ];

  return (
    <div>
      <ModuleHeader
        title="Executive Overview"
        description="Live operational metrics from PostgreSQL. Changes published here synchronize immediately with the bilingual public website."
        badge={<StatusBadge label={`Last synced: ${formatAdminDate(state.lastUpdatedAt)}`} tone="slate" />}
        actions={
          <button
            type="button"
            onClick={() => void handleRefresh()}
            disabled={isLoadingAdmin}
            className="inline-flex items-center gap-2 rounded-sm border border-[#082840] bg-white px-3.5 py-2 text-xs font-semibold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white disabled:opacity-60"
          >
            {isLoadingAdmin ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" />
            )}
            <span>{isLoadingAdmin ? 'Syncing...' : 'Refresh Live Data'}</span>
          </button>
        }
      />

      <SaveToast message={toast?.message ?? null} tone={toast?.tone ?? 'success'} />

      {/* KPI Grid — Live PostgreSQL Counts */}
      <section aria-label="Live PostgreSQL KPIs" className="mb-8">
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

      {/* Quick Actions & Governance */}
      <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-sm border border-[#DCE2E8] bg-white p-5 lg:col-span-2">
          <h2 className="text-base font-bold text-[#082840]">Quick Management Actions</h2>
          <p className="mt-1 text-xs text-[#485563]">
            Jump directly to editorial workflows or open public intake pages.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onNavigate('website-content')}
              className="flex items-center justify-between rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-3.5 py-2.5 text-left text-xs font-semibold text-[#082840] hover:border-[#082840]"
            >
              <span>Edit Homepage &amp; About Copy (EN/AR)</span>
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
              <span>Manage Portfolio Projects</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#C49A35]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('staff')}
              className="flex items-center justify-between rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-3.5 py-2.5 text-left text-xs font-semibold text-[#082840] hover:border-[#082840]"
            >
              <span>Manage Authorized Staff &amp; Roles</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#C49A35]" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DCE2E8] pt-4 text-xs">
            <span className="font-semibold text-[#082840]">Open Public Pages:</span>
            <Link
              href={`/${state.locale}/request-quote`}
              className="rounded-sm bg-[#082840] px-2.5 py-1 font-medium text-white hover:bg-[#061B2C]"
            >
              Request a Quote
            </Link>
            <Link
              href={`/${state.locale}/careers`}
              className="rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1 font-medium text-[#082840] hover:border-[#082840]"
            >
              Careers Page
            </Link>
            <Link
              href={`/${state.locale}/contact`}
              className="rounded-sm border border-[#DCE2E8] bg-white px-2.5 py-1 font-medium text-[#082840] hover:border-[#082840]"
            >
              Contact Page
            </Link>
          </div>
        </div>

        {/* Production Security & Editorial Policy */}
        <div className="rounded-sm border border-[#C49A35]/40 bg-[#082840] p-5 text-white">
          <div className="flex items-center gap-2 text-[#C49A35]">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Security &amp; Editorial Policy
            </h2>
          </div>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-white/85">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span>
                Google OAuth &amp; staff RBAC protect all administrative API routes and binary CV downloads.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span>
                Candidate CVs and quotation attachments are persisted securely in PostgreSQL.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span>
                Strict factual accuracy: no fabricated projects, vacancies, testimonials, CR numbers, or ISO badges.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Live Production Infrastructure Summary */}
      <section className="rounded-sm border border-[#DCE2E8] bg-white p-5 sm:p-6">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-[#082840]">Production System Status</h2>
            <p className="text-xs text-[#485563]">
              Live PostgreSQL persistence and Supabase Google authentication endpoints.
            </p>
          </div>
          <StatusBadge label="PostgreSQL + Supabase Live" tone="green" />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {infrastructurePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-sm border border-[#DCE2E8] bg-[#F4F5F6]/60 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#082840] text-[#C49A35]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#082840]">{pillar.title}</h3>
                      <p className="font-mono text-[11px] text-[#485563]">{pillar.endpoint}</p>
                    </div>
                  </div>
                  <StatusBadge label={pillar.status} tone="green" />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#485563]">{pillar.detail}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
