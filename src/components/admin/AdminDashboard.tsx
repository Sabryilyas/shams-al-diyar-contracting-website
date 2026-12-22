'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ADMIN_NAV_ITEMS, type AdminModuleId } from '@/components/admin/admin-types';
import { AdminShell } from '@/components/admin/AdminShell';
import { ApplicationsModule } from '@/components/admin/modules/ApplicationsModule';
import { BannersModule } from '@/components/admin/modules/BannersModule';
import { ContactModule } from '@/components/admin/modules/ContactModule';
import { EnquiriesModule } from '@/components/admin/modules/EnquiriesModule';
import { LanguageModule } from '@/components/admin/modules/LanguageModule';
import { OverviewModule } from '@/components/admin/modules/OverviewModule';
import { ProjectsModule } from '@/components/admin/modules/ProjectsModule';
import { QuotationsModule } from '@/components/admin/modules/QuotationsModule';
import { SeoModule } from '@/components/admin/modules/SeoModule';
import { ServicesModule } from '@/components/admin/modules/ServicesModule';
import { SocialModule } from '@/components/admin/modules/SocialModule';
import { StaffModule } from '@/components/admin/modules/StaffModule';
import { TestimonialsModule } from '@/components/admin/modules/TestimonialsModule';
import { VacanciesModule } from '@/components/admin/modules/VacanciesModule';
import { WebsiteContentModule } from '@/components/admin/modules/WebsiteContentModule';
import { useDemoStore } from '@/lib/demo-store';
import type { AdminSessionPayload } from '@/lib/server/supabase-auth';
import type { AdminOverviewData } from '@/types';

const VALID_MODULE_IDS = new Set<string>(ADMIN_NAV_ITEMS.map((item) => item.id));
const HASH_EVENT = 'admin-module-hash-change';

function subscribeToModuleHash(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('hashchange', callback);
  window.addEventListener(HASH_EVENT, callback);
  return () => {
    window.removeEventListener('hashchange', callback);
    window.removeEventListener(HASH_EVENT, callback);
  };
}

function getModuleSnapshot(): AdminModuleId {
  if (typeof window === 'undefined') return 'overview';
  const hash = window.location.hash.replace(/^#/, '');
  return hash && VALID_MODULE_IDS.has(hash) ? (hash as AdminModuleId) : 'overview';
}

function getServerModuleSnapshot(): AdminModuleId {
  return 'overview';
}

export function AdminDashboard({
  initialAdmin = null,
  initialData = null,
}: {
  initialAdmin?: AdminSessionPayload | null;
  initialData?: AdminOverviewData | null;
}) {
  const { hydrateAdminData, loadAdminOverview } = useDemoStore();
  const [hydrationError, setHydrationError] = useState<string | null>(null);
  const didInitRef = useRef(false);

  const activeModule = useSyncExternalStore(
    subscribeToModuleHash,
    getModuleSnapshot,
    getServerModuleSnapshot
  );

  useEffect(() => {
    if (didInitRef.current) return;
    didInitRef.current = true;

    if (initialData && initialAdmin) {
      hydrateAdminData(initialData, initialAdmin);
      return;
    }

    loadAdminOverview().catch((err) => {
      setHydrationError(
        err instanceof Error ? err.message : 'Unable to load PostgreSQL admin data.'
      );
    });
  }, [hydrateAdminData, initialAdmin, initialData, loadAdminOverview]);

  const handleSelectModule = (moduleId: AdminModuleId) => {
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${moduleId}`);
      window.dispatchEvent(new Event(HASH_EVENT));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderModule = () => {
    switch (activeModule) {
      case 'overview':
        return <OverviewModule onNavigate={handleSelectModule} />;
      case 'website-content':
        return <WebsiteContentModule />;
      case 'services':
        return <ServicesModule />;
      case 'projects':
        return <ProjectsModule />;
      case 'vacancies':
        return <VacanciesModule />;
      case 'applications':
        return <ApplicationsModule />;
      case 'enquiries':
        return <EnquiriesModule />;
      case 'quotations':
        return <QuotationsModule />;
      case 'testimonials':
        return <TestimonialsModule />;
      case 'languages':
        return <LanguageModule onNavigate={handleSelectModule} />;
      case 'contact':
        return <ContactModule />;
      case 'social':
        return <SocialModule />;
      case 'seo':
        return <SeoModule />;
      case 'banners':
        return <BannersModule />;
      case 'staff':
        return <StaffModule />;
      default:
        return <OverviewModule onNavigate={handleSelectModule} />;
    }
  };

  return (
    <AdminShell
      activeModule={activeModule}
      onSelectModule={handleSelectModule}
      initialAdmin={initialAdmin}
      hydrationError={hydrationError}
    >
      {renderModule()}
    </AdminShell>
  );
}
