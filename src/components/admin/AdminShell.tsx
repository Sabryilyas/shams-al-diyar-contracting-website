'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  Briefcase,
  Building2,
  ExternalLink,
  FileSpreadsheet,
  FolderKanban,
  Globe,
  HardHat,
  Inbox,
  LayoutDashboard,
  Megaphone,
  Menu,
  MessageSquareQuote,
  Phone,
  Search,
  Share2,
  UserCheck,
  Wrench,
  X,
} from 'lucide-react';
import {
  ADMIN_NAV_GROUPS,
  ADMIN_NAV_ITEMS,
  type AdminModuleId,
} from '@/components/admin/admin-types';
import { BRAND_ASSETS, COMPANY_FACTS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';

const MODULE_ICONS: Record<AdminModuleId, React.ComponentType<{ className?: string }>> = {
  overview: LayoutDashboard,
  'website-content': Building2,
  services: Wrench,
  projects: FolderKanban,
  vacancies: Briefcase,
  applications: UserCheck,
  enquiries: Inbox,
  quotations: FileSpreadsheet,
  testimonials: MessageSquareQuote,
  languages: Globe,
  contact: Phone,
  social: Share2,
  seo: Search,
  banners: Megaphone,
};

export function AdminShell({
  activeModule,
  onSelectModule,
  children,
}: {
  activeModule: AdminModuleId;
  onSelectModule: (id: AdminModuleId) => void;
  children: React.ReactNode;
}) {
  const { state, setLocale, isHydrated } = useDemoStore();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getModuleCount = (id: AdminModuleId): number | null => {
    switch (id) {
      case 'services':
        return state.services.length;
      case 'projects':
        return state.projects.length;
      case 'vacancies':
        return state.vacancies.length;
      case 'applications':
        return state.jobApplications.length;
      case 'enquiries':
        return state.contactEnquiries.length;
      case 'quotations':
        return state.quotationRequests.length;
      case 'testimonials':
        return state.testimonials.length;
      case 'banners':
        return state.banners.length;
      default:
        return null;
    }
  };

  const handleNavClick = (id: AdminModuleId) => {
    onSelectModule(id);
    setMobileDrawerOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#082840] text-white">
      {/* Brand Identity */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-sm border border-[#C49A35]/40 bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND_ASSETS.logo}
            alt={COMPANY_FACTS.nameEn}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-bold uppercase tracking-wider text-white">
            Shams Al Diyar
          </p>
          <p className="truncate text-[11px] font-medium text-[#C49A35]">
            Admin Console (Demo)
          </p>
        </div>
      </div>

      {/* Navigation Modules */}
      <nav aria-label="Admin Dashboard Modules" className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-5">
          {ADMIN_NAV_GROUPS.map((group) => {
            const items = ADMIN_NAV_ITEMS.filter((item) => item.group === group.key);
            return (
              <div key={group.key}>
                <p className="mb-2 px-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
                  {group.title}
                </p>
                <ul className="space-y-1">
                  {items.map((item) => {
                    const Icon = MODULE_ICONS[item.id];
                    const isActive = activeModule === item.id;
                    const count = getModuleCount(item.id);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleNavClick(item.id)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-[#C49A35] text-[#061B2C] shadow-sm'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isActive ? 'text-[#061B2C]' : 'text-[#C49A35]'
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                          </span>
                          {count !== null ? (
                            <span
                              className={`shrink-0 rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                                isActive
                                  ? 'bg-[#061B2C]/15 text-[#061B2C]'
                                  : 'bg-white/10 text-white/80'
                              }`}
                            >
                              {count}
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Footer Info */}
      <div className="border-t border-white/10 px-4 py-3 text-[11px] text-white/70">
        <div className="flex items-center gap-1.5 font-semibold text-[#C49A35]">
          <HardHat className="h-3.5 w-3.5" />
          <span>{COMPANY_FACTS.sloganEn}</span>
        </div>
        <p className="mt-1 leading-relaxed text-white/60">
          {COMPANY_FACTS.cityCountryEn} • Local DemoStore
        </p>
      </div>
    </div>
  );

  return (
    <div dir="ltr" className="min-h-screen bg-[#F4F5F6] text-[#485563]">
      {/* Persistent Prominent Demo Mode Banner */}
      <div
        role="region"
        aria-label="Demonstration mode notice"
        className="sticky top-0 z-40 border-b-2 border-[#C49A35] bg-[#061B2C] px-4 py-2.5 text-white shadow-sm"
      >
        <div className="mx-auto flex max-w-[1600px] flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 sm:items-center">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35] sm:mt-0" />
            <p className="text-xs leading-snug sm:text-[13px]">
              <strong className="font-bold tracking-wide text-[#C49A35]">
                DEMO MODE — DATA IS STORED LOCALLY IN THIS BROWSER.
              </strong>{' '}
              <span className="text-white/90">
                Frontend administration demonstration only: no production authentication, no remote
                database, and no raw CV binaries or sensitive PII are stored on any server.
              </span>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 pl-6 sm:pl-0">
            <span className="rounded-sm border border-white/20 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/90">
              {isHydrated ? 'Browser Storage Active' : 'Hydrating...'}
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-52px)] max-w-[1600px]">
        {/* Desktop Sidebar */}
        <aside className="hidden w-72 shrink-0 border-r border-[#DCE2E8] lg:block">
          <div className="sticky top-[44px] h-[calc(100vh-44px)]">{sidebarContent}</div>
        </aside>

        {/* Mobile Drawer Overlay */}
        {mobileDrawerOpen ? (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Admin navigation drawer"
          >
            <div
              className="fixed inset-0 bg-[#061B2C]/70 backdrop-blur-[1px]"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <div className="relative z-10 flex w-72 max-w-[85vw] flex-col shadow-2xl">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close navigation drawer"
                className="absolute right-3 top-3.5 rounded-sm p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              {sidebarContent}
            </div>
          </div>
        ) : null}

        {/* Main Workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Sub-header Utility Bar */}
          <header className="border-b border-[#DCE2E8] bg-white px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(true)}
                  aria-label="Open navigation menu"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-2.5 py-1.5 text-xs font-semibold text-[#082840] hover:border-[#082840] lg:hidden"
                >
                  <Menu className="h-4 w-4" />
                  <span>Modules</span>
                </button>
                <div className="text-xs text-[#485563]">
                  <span className="font-semibold text-[#082840]">Shams Al Diyar Contracting</span>
                  <span className="mx-1.5 text-[#DCE2E8]">/</span>
                  <span>Admin Preview</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Site preview locale"
                  className="inline-flex items-center rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] p-0.5 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => setLocale('en')}
                    className={`rounded-sm px-2.5 py-1 font-semibold transition-colors ${
                      state.locale === 'en'
                        ? 'bg-[#082840] text-white'
                        : 'text-[#485563] hover:text-[#082840]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale('ar')}
                    className={`rounded-sm px-2.5 py-1 font-semibold transition-colors ${
                      state.locale === 'ar'
                        ? 'bg-[#082840] text-white'
                        : 'text-[#485563] hover:text-[#082840]'
                    }`}
                  >
                    AR
                  </button>
                </div>

                <Link
                  href={`/${state.locale}`}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#082840] bg-white px-3 py-1.5 text-xs font-semibold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white"
                >
                  <span>View Public Site ({state.locale.toUpperCase()})</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </header>

          {/* Module Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-6xl">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
