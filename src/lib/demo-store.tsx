'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  DEFAULT_SEO_SETTINGS,
  DEFAULT_SITE_SETTINGS,
  DEMO_MODE,
  SEED_BANNERS,
  SEED_INDUSTRIES,
  SEED_PROJECTS,
  SEED_SERVICES,
  SEED_TESTIMONIALS,
  SEED_VACANCIES,
} from '@/lib/constants';
import type { AdminSessionPayload } from '@/lib/server/supabase-auth';
import { signOutBrowserSupabaseClient } from '@/lib/supabase/client';
import type {
  AdminOverviewData,
  AdminRole,
  AdminStaffMember,
  ApplicationStatus,
  AttachmentMeta,
  BannerItem,
  ContactEnquiryRecord,
  DemoStoreState,
  EnquiryStatus,
  JobApplicationRecord,
  Locale,
  ProjectItem,
  PublicBootstrapData,
  QuotationRequestRecord,
  QuotationStatus,
  SeoSettings,
  ServiceItem,
  ServiceStatus,
  SiteSettings,
  TestimonialItem,
  VacancyItem,
} from '@/types';

export type SubmissionKind = 'quotation' | 'application' | 'enquiry';

function createInitialState(initialPublicData?: PublicBootstrapData): DemoStoreState {
  const nowIso = new Date(0).toISOString();
  if (initialPublicData) {
    return {
      locale: initialPublicData.siteSettings.defaultLocale ?? DEFAULT_SITE_SETTINGS.defaultLocale,
      services: initialPublicData.services,
      projects: initialPublicData.projects,
      industries: initialPublicData.industries,
      vacancies: initialPublicData.vacancies,
      testimonials: initialPublicData.testimonials,
      banners: initialPublicData.banners,
      siteSettings: initialPublicData.siteSettings,
      seoSettings: initialPublicData.seoSettings,
      jobApplications: [],
      quotationRequests: [],
      contactEnquiries: [],
      lastUpdatedAt: nowIso,
    };
  }

  return {
    locale: DEFAULT_SITE_SETTINGS.defaultLocale,
    services: SEED_SERVICES,
    projects: SEED_PROJECTS,
    industries: SEED_INDUSTRIES,
    vacancies: SEED_VACANCIES,
    testimonials: SEED_TESTIMONIALS,
    banners: SEED_BANNERS,
    siteSettings: DEFAULT_SITE_SETTINGS,
    seoSettings: DEFAULT_SEO_SETTINGS,
    jobApplications: [],
    quotationRequests: [],
    contactEnquiries: [],
    lastUpdatedAt: nowIso,
  };
}

async function parseApiResponse<T>(res: Response): Promise<T> {
  const text = await res.text();
  let data: Record<string, unknown> = {};
  if (text) {
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      if (!res.ok) {
        throw new Error(`Request failed (${res.status}): ${text.slice(0, 200)}`);
      }
      throw new Error('Server returned invalid JSON.');
    }
  }

  if (!res.ok) {
    const errorMessage =
      typeof data.error === 'string' && data.error.trim().length > 0
        ? data.error
        : `Request failed with status ${res.status}.`;
    throw new Error(errorMessage);
  }

  return data as T;
}

export interface SubmitQuotationInput {
  clientName: string;
  contactPerson?: string;
  companyName?: string;
  email: string;
  phone: string;
  whatsapp?: string;
  serviceIds: string[];
  industrySector?: string;
  projectLocation: string;
  estimatedAreaSqm?: string;
  targetTimeline?: string;
  expectedStartDate?: string;
  budgetRange?: string;
  attachments?: AttachmentMeta[];
  attachmentNames?: { name: string; category: string; sizeBytes: number }[];
  scopeDetails: string;
  consent?: boolean;
}

export interface SubmitJobApplicationInput {
  vacancyId?: string;
  vacancyTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  whatsapp?: string;
  department?: string;
  qualifications?: string;
  nationality?: string;
  yearsExperience: number;
  currentLocation: string;
  coverNote?: string;
  cvAttachmentId?: string;
  cvFileName?: string;
  cvFileSizeBytes?: number;
  cvMimeType?: string;
  consent?: boolean;
}

export interface SubmitContactEnquiryInput {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  preferredChannel?: 'phone' | 'email' | 'whatsapp';
  consent?: boolean;
}

export interface DemoStoreContextValue {
  state: DemoStoreState;
  isDemoMode: boolean;
  isHydrated: boolean;
  publishedServices: ServiceItem[];
  pendingServices: ServiceItem[];
  adminUser: AdminSessionPayload | null;
  staff: AdminStaffMember[];
  isLoadingAdmin: boolean;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  hydratePublicData: (data: PublicBootstrapData) => void;
  refreshPublicData: () => Promise<void>;
  hydrateAdminData: (overview: AdminOverviewData, admin: AdminSessionPayload | null) => void;
  loadAdminOverview: () => Promise<void>;
  signOut: () => Promise<void>;
  addOrUpdateStaff: (
    email: string,
    role: AdminRole,
    name?: string
  ) => Promise<AdminStaffMember>;
  removeStaff: (email: string) => Promise<void>;
  addService: (
    service: Omit<ServiceItem, 'id' | 'createdAt' | 'updatedAt'>
  ) => Promise<ServiceItem>;
  updateService: (id: string, updates: Partial<ServiceItem>) => Promise<ServiceItem>;
  deleteService: (id: string) => Promise<void>;
  setServiceStatus: (id: string, status: ServiceStatus) => Promise<ServiceItem>;
  addProject: (project: Omit<ProjectItem, 'id'>) => Promise<ProjectItem>;
  updateProject: (id: string, updates: Partial<ProjectItem>) => Promise<ProjectItem>;
  deleteProject: (id: string) => Promise<void>;
  addVacancy: (vacancy: Omit<VacancyItem, 'id' | 'postedAt'>) => Promise<VacancyItem>;
  updateVacancy: (id: string, updates: Partial<VacancyItem>) => Promise<VacancyItem>;
  deleteVacancy: (id: string) => Promise<void>;
  addTestimonial: (
    testimonial: Omit<TestimonialItem, 'id'>
  ) => Promise<TestimonialItem>;
  updateTestimonial: (
    id: string,
    updates: Partial<TestimonialItem>
  ) => Promise<TestimonialItem>;
  deleteTestimonial: (id: string) => Promise<void>;
  addBanner: (banner: Omit<BannerItem, 'id'>) => Promise<BannerItem>;
  updateBanner: (id: string, updates: Partial<BannerItem>) => Promise<BannerItem>;
  deleteBanner: (id: string) => Promise<void>;
  updateSiteSettings: (updates: Partial<SiteSettings>) => Promise<SiteSettings>;
  updateSeoSettings: (updates: Partial<SeoSettings>) => Promise<SeoSettings>;
  submitQuotation: (input: SubmitQuotationInput) => Promise<QuotationRequestRecord>;
  updateQuotationStatus: (id: string, status: QuotationStatus) => Promise<void>;
  submitJobApplication: (
    input: SubmitJobApplicationInput
  ) => Promise<JobApplicationRecord>;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => Promise<void>;
  submitContactEnquiry: (
    input: SubmitContactEnquiryInput
  ) => Promise<ContactEnquiryRecord>;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => Promise<void>;
  deleteSubmission: (kind: SubmissionKind, id: string) => Promise<void>;
}

const DemoStoreContext = createContext<DemoStoreContextValue | null>(null);

export function DemoStoreProvider({
  children,
  initialPublicData,
}: {
  children: React.ReactNode;
  initialPublicData?: PublicBootstrapData;
}) {
  const [state, setState] = useState<DemoStoreState>(() =>
    createInitialState(initialPublicData)
  );
  const [isHydrated, setIsHydrated] = useState<boolean>(Boolean(initialPublicData));
  const [adminUser, setAdminUser] = useState<AdminSessionPayload | null>(null);
  const [staff, setStaff] = useState<AdminStaffMember[]>([]);
  const [isLoadingAdmin, setIsLoadingAdmin] = useState<boolean>(false);
  const hasPublicHydrationRef = useRef<boolean>(Boolean(initialPublicData));

  const hydratePublicData = useCallback((data: PublicBootstrapData) => {
    hasPublicHydrationRef.current = true;
    setState((prev) => ({
      ...prev,
      services: data.services,
      projects: data.projects,
      industries: data.industries,
      vacancies: data.vacancies,
      testimonials: data.testimonials,
      banners: data.banners,
      siteSettings: data.siteSettings,
      seoSettings: data.seoSettings,
      lastUpdatedAt: new Date().toISOString(),
    }));
    setIsHydrated(true);
  }, []);

  const refreshPublicData = useCallback(async () => {
    const res = await fetch('/api/cms/bootstrap', {
      method: 'GET',
      cache: 'no-store',
    });
    const data = await parseApiResponse<PublicBootstrapData>(res);
    hydratePublicData(data);
  }, [hydratePublicData]);

  // If no SSR initialPublicData was provided via hydratePublicData, load live DB data on mount
  useEffect(() => {
    if (hasPublicHydrationRef.current) return;
    let cancelled = false;

    void (async () => {
      try {
        const res = await fetch('/api/cms/bootstrap', {
          method: 'GET',
          cache: 'no-store',
        });
        if (!res.ok) return;
        const data = (await res.json()) as PublicBootstrapData;
        if (!cancelled) {
          hydratePublicData(data);
        }
      } catch {
        // Keep baseline defaults if bootstrap request fails
      } finally {
        if (!cancelled) {
          setIsHydrated(true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [hydratePublicData]);

  // Synchronize HTML lang and dir attributes for bilingual EN/AR support
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = state.locale;
    document.documentElement.dir = state.locale === 'ar' ? 'rtl' : 'ltr';
  }, [state.locale]);

  const setLocale = useCallback((locale: Locale) => {
    setState((prev) => ({
      ...prev,
      locale,
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const toggleLocale = useCallback(() => {
    setState((prev) => ({
      ...prev,
      locale: prev.locale === 'en' ? 'ar' : 'en',
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const hydrateAdminData = useCallback(
    (overview: AdminOverviewData, admin: AdminSessionPayload | null) => {
      hasPublicHydrationRef.current = true;
      setAdminUser(admin);
      setStaff(overview.staff ?? []);
      setState((prev) => ({
        ...prev,
        services: overview.services,
        projects: overview.projects,
        industries: overview.industries,
        vacancies: overview.vacancies,
        testimonials: overview.testimonials,
        banners: overview.banners,
        siteSettings: overview.siteSettings,
        seoSettings: overview.seoSettings,
        jobApplications: overview.jobApplications,
        quotationRequests: overview.quotationRequests,
        contactEnquiries: overview.contactEnquiries,
        lastUpdatedAt: new Date().toISOString(),
      }));
      setIsHydrated(true);
    },
    []
  );

  const loadAdminOverview = useCallback(async () => {
    setIsLoadingAdmin(true);
    try {
      const res = await fetch('/api/admin/overview', {
        method: 'GET',
        cache: 'no-store',
      });
      const data = await parseApiResponse<
        AdminOverviewData & { admin?: AdminSessionPayload | null }
      >(res);
      hydrateAdminData(data, data.admin ?? null);
    } finally {
      setIsLoadingAdmin(false);
    }
  }, [hydrateAdminData]);

  const signOut = useCallback(async () => {
    await signOutBrowserSupabaseClient();
    const res = await fetch('/api/auth/session', { method: 'DELETE' });
    await parseApiResponse<{ ok: boolean }>(res);
    setAdminUser(null);
    setStaff([]);
    setState((prev) => ({
      ...prev,
      jobApplications: [],
      quotationRequests: [],
      contactEnquiries: [],
    }));
  }, []);

  const addOrUpdateStaff = useCallback(
    async (
      email: string,
      role: AdminRole,
      name?: string
    ): Promise<AdminStaffMember> => {
      const res = await fetch('/api/admin/staff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role, name }),
      });
      const data = await parseApiResponse<{
        member: AdminStaffMember;
        staff: AdminStaffMember[];
      }>(res);
      setStaff(data.staff);
      return data.member;
    },
    []
  );

  const removeStaff = useCallback(async (email: string): Promise<void> => {
    const res = await fetch(
      `/api/admin/staff?email=${encodeURIComponent(email)}`,
      { method: 'DELETE' }
    );
    const data = await parseApiResponse<{
      ok: boolean;
      staff: AdminStaffMember[];
    }>(res);
    setStaff(data.staff);
  }, []);

  const addService = useCallback(
    async (
      service: Omit<ServiceItem, 'id' | 'createdAt' | 'updatedAt'>
    ): Promise<ServiceItem> => {
      const res = await fetch('/api/admin/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(service),
      });
      const data = await parseApiResponse<{ item: ServiceItem }>(res);
      setState((prev) => ({
        ...prev,
        services: [...prev.services, data.item].sort((a, b) => a.order - b.order),
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.item;
    },
    []
  );

  const updateService = useCallback(
    async (id: string, updates: Partial<ServiceItem>): Promise<ServiceItem> => {
      const res = await fetch('/api/admin/services', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...updates, id }),
      });
      const data = await parseApiResponse<{ item: ServiceItem }>(res);
      setState((prev) => ({
        ...prev,
        services: prev.services
          .map((item) => (item.id === id ? data.item : item))
          .sort((a, b) => a.order - b.order),
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.item;
    },
    []
  );

  const deleteService = useCallback(async (id: string): Promise<void> => {
    const res = await fetch(`/api/admin/services?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    await parseApiResponse<{ ok: boolean }>(res);
    setState((prev) => ({
      ...prev,
      services: prev.services.filter((item) => item.id !== id),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const setServiceStatus = useCallback(
    async (id: string, status: ServiceStatus): Promise<ServiceItem> => {
      return updateService(id, { status });
    },
    [updateService]
  );

  const addProject = useCallback(
    async (project: Omit<ProjectItem, 'id'>): Promise<ProjectItem> => {
      const res = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project),
      });
      const data = await parseApiResponse<{ item: ProjectItem }>(res);
      setState((prev) => ({
        ...prev,
        projects: [data.item, ...prev.projects],
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.item;
    },
    []
  );

  const updateProject = useCallback(
    async (id: string, updates: Partial<ProjectItem>): Promise<ProjectItem> => {
      const res = await fetch('/api/admin/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...updates, id }),
      });
      const data = await parseApiResponse<{ item: ProjectItem }>(res);
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((item) => (item.id === id ? data.item : item)),
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.item;
    },
    []
  );

  const deleteProject = useCallback(async (id: string): Promise<void> => {
    const res = await fetch(`/api/admin/projects?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    await parseApiResponse<{ ok: boolean }>(res);
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const addVacancy = useCallback(
    async (vacancy: Omit<VacancyItem, 'id' | 'postedAt'>): Promise<VacancyItem> => {
      const res = await fetch('/api/admin/vacancies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vacancy),
      });
      const data = await parseApiResponse<{ item: VacancyItem }>(res);
      setState((prev) => ({
        ...prev,
        vacancies: [data.item, ...prev.vacancies],
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.item;
    },
    []
  );

  const updateVacancy = useCallback(
    async (id: string, updates: Partial<VacancyItem>): Promise<VacancyItem> => {
      const res = await fetch('/api/admin/vacancies', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...updates, id }),
      });
      const data = await parseApiResponse<{ item: VacancyItem }>(res);
      setState((prev) => ({
        ...prev,
        vacancies: prev.vacancies.map((item) => (item.id === id ? data.item : item)),
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.item;
    },
    []
  );

  const deleteVacancy = useCallback(async (id: string): Promise<void> => {
    const res = await fetch(`/api/admin/vacancies?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    await parseApiResponse<{ ok: boolean }>(res);
    setState((prev) => ({
      ...prev,
      vacancies: prev.vacancies.filter((item) => item.id !== id),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const addTestimonial = useCallback(
    async (testimonial: Omit<TestimonialItem, 'id'>): Promise<TestimonialItem> => {
      const res = await fetch('/api/admin/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testimonial),
      });
      const data = await parseApiResponse<{ item: TestimonialItem }>(res);
      setState((prev) => ({
        ...prev,
        testimonials: [data.item, ...prev.testimonials],
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.item;
    },
    []
  );

  const updateTestimonial = useCallback(
    async (
      id: string,
      updates: Partial<TestimonialItem>
    ): Promise<TestimonialItem> => {
      const res = await fetch('/api/admin/testimonials', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...updates, id }),
      });
      const data = await parseApiResponse<{ item: TestimonialItem }>(res);
      setState((prev) => ({
        ...prev,
        testimonials: prev.testimonials.map((item) =>
          item.id === id ? data.item : item
        ),
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.item;
    },
    []
  );

  const deleteTestimonial = useCallback(async (id: string): Promise<void> => {
    const res = await fetch(
      `/api/admin/testimonials?id=${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    );
    await parseApiResponse<{ ok: boolean }>(res);
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((item) => item.id !== id),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const addBanner = useCallback(
    async (banner: Omit<BannerItem, 'id'>): Promise<BannerItem> => {
      const res = await fetch('/api/admin/banners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(banner),
      });
      const data = await parseApiResponse<{ item: BannerItem }>(res);
      setState((prev) => ({
        ...prev,
        banners: [data.item, ...prev.banners],
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.item;
    },
    []
  );

  const updateBanner = useCallback(
    async (id: string, updates: Partial<BannerItem>): Promise<BannerItem> => {
      const res = await fetch('/api/admin/banners', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...updates, id }),
      });
      const data = await parseApiResponse<{ item: BannerItem }>(res);
      setState((prev) => ({
        ...prev,
        banners: prev.banners.map((item) => (item.id === id ? data.item : item)),
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.item;
    },
    []
  );

  const deleteBanner = useCallback(async (id: string): Promise<void> => {
    const res = await fetch(`/api/admin/banners?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    await parseApiResponse<{ ok: boolean }>(res);
    setState((prev) => ({
      ...prev,
      banners: prev.banners.filter((item) => item.id !== id),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const updateSiteSettings = useCallback(
    async (updates: Partial<SiteSettings>): Promise<SiteSettings> => {
      const payload: Record<string, unknown> = { ...updates };
      if ('contentOverrides' in updates && updates.contentOverrides === undefined) {
        payload.contentOverrides = null;
      }

      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await parseApiResponse<{ siteSettings: SiteSettings }>(res);
      setState((prev) => ({
        ...prev,
        siteSettings: data.siteSettings,
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.siteSettings;
    },
    []
  );

  const updateSeoSettings = useCallback(
    async (updates: Partial<SeoSettings>): Promise<SeoSettings> => {
      const res = await fetch('/api/admin/seo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      const data = await parseApiResponse<{ seoSettings: SeoSettings }>(res);
      setState((prev) => ({
        ...prev,
        seoSettings: data.seoSettings,
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.seoSettings;
    },
    []
  );

  const submitQuotation = useCallback(
    async (input: SubmitQuotationInput): Promise<QuotationRequestRecord> => {
      const res = await fetch('/api/public/quotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...input,
          contactPerson: input.contactPerson ?? '',
          consent: input.consent ?? true,
        }),
      });
      const data = await parseApiResponse<{ record: QuotationRequestRecord }>(res);
      setState((prev) => ({
        ...prev,
        quotationRequests: [data.record, ...prev.quotationRequests],
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.record;
    },
    []
  );

  const updateQuotationStatus = useCallback(
    async (id: string, status: QuotationStatus): Promise<void> => {
      const res = await fetch('/api/admin/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'quotation', id, status }),
      });
      await parseApiResponse<{ ok: boolean }>(res);
      setState((prev) => ({
        ...prev,
        quotationRequests: prev.quotationRequests.map((item) =>
          item.id === id ? { ...item, status } : item
        ),
        lastUpdatedAt: new Date().toISOString(),
      }));
    },
    []
  );

  const submitJobApplication = useCallback(
    async (input: SubmitJobApplicationInput): Promise<JobApplicationRecord> => {
      const res = await fetch('/api/public/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...input,
          consent: input.consent ?? true,
        }),
      });
      const data = await parseApiResponse<{ record: JobApplicationRecord }>(res);
      setState((prev) => ({
        ...prev,
        jobApplications: [data.record, ...prev.jobApplications],
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.record;
    },
    []
  );

  const updateApplicationStatus = useCallback(
    async (id: string, status: ApplicationStatus): Promise<void> => {
      const res = await fetch('/api/admin/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'application', id, status }),
      });
      await parseApiResponse<{ ok: boolean }>(res);
      setState((prev) => ({
        ...prev,
        jobApplications: prev.jobApplications.map((item) =>
          item.id === id ? { ...item, status } : item
        ),
        lastUpdatedAt: new Date().toISOString(),
      }));
    },
    []
  );

  const submitContactEnquiry = useCallback(
    async (input: SubmitContactEnquiryInput): Promise<ContactEnquiryRecord> => {
      const res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...input,
          consent: input.consent ?? true,
        }),
      });
      const data = await parseApiResponse<{ record: ContactEnquiryRecord }>(res);
      setState((prev) => ({
        ...prev,
        contactEnquiries: [data.record, ...prev.contactEnquiries],
        lastUpdatedAt: new Date().toISOString(),
      }));
      return data.record;
    },
    []
  );

  const updateEnquiryStatus = useCallback(
    async (id: string, status: EnquiryStatus): Promise<void> => {
      const res = await fetch('/api/admin/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'enquiry', id, status }),
      });
      await parseApiResponse<{ ok: boolean }>(res);
      setState((prev) => ({
        ...prev,
        contactEnquiries: prev.contactEnquiries.map((item) =>
          item.id === id ? { ...item, status } : item
        ),
        lastUpdatedAt: new Date().toISOString(),
      }));
    },
    []
  );

  const deleteSubmission = useCallback(
    async (kind: SubmissionKind, id: string): Promise<void> => {
      const res = await fetch('/api/admin/submissions', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, id }),
      });
      await parseApiResponse<{ ok: boolean }>(res);
      setState((prev) => ({
        ...prev,
        quotationRequests:
          kind === 'quotation'
            ? prev.quotationRequests.filter((item) => item.id !== id)
            : prev.quotationRequests,
        jobApplications:
          kind === 'application'
            ? prev.jobApplications.filter((item) => item.id !== id)
            : prev.jobApplications,
        contactEnquiries:
          kind === 'enquiry'
            ? prev.contactEnquiries.filter((item) => item.id !== id)
            : prev.contactEnquiries,
        lastUpdatedAt: new Date().toISOString(),
      }));
    },
    []
  );

  const publishedServices = useMemo(
    () => state.services.filter((service) => service.status === 'published'),
    [state.services]
  );

  const pendingServices = useMemo(
    () => state.services.filter((service) => service.status === 'pending_approval'),
    [state.services]
  );

  const value = useMemo<DemoStoreContextValue>(
    () => ({
      state,
      isDemoMode: DEMO_MODE,
      isHydrated,
      publishedServices,
      pendingServices,
      adminUser,
      staff,
      isLoadingAdmin,
      setLocale,
      toggleLocale,
      hydratePublicData,
      refreshPublicData,
      hydrateAdminData,
      loadAdminOverview,
      signOut,
      addOrUpdateStaff,
      removeStaff,
      addService,
      updateService,
      deleteService,
      setServiceStatus,
      addProject,
      updateProject,
      deleteProject,
      addVacancy,
      updateVacancy,
      deleteVacancy,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      addBanner,
      updateBanner,
      deleteBanner,
      updateSiteSettings,
      updateSeoSettings,
      submitQuotation,
      updateQuotationStatus,
      submitJobApplication,
      updateApplicationStatus,
      submitContactEnquiry,
      updateEnquiryStatus,
      deleteSubmission,
    }),
    [
      state,
      isHydrated,
      publishedServices,
      pendingServices,
      adminUser,
      staff,
      isLoadingAdmin,
      setLocale,
      toggleLocale,
      hydratePublicData,
      refreshPublicData,
      hydrateAdminData,
      loadAdminOverview,
      signOut,
      addOrUpdateStaff,
      removeStaff,
      addService,
      updateService,
      deleteService,
      setServiceStatus,
      addProject,
      updateProject,
      deleteProject,
      addVacancy,
      updateVacancy,
      deleteVacancy,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      addBanner,
      updateBanner,
      deleteBanner,
      updateSiteSettings,
      updateSeoSettings,
      submitQuotation,
      updateQuotationStatus,
      submitJobApplication,
      updateApplicationStatus,
      submitContactEnquiry,
      updateEnquiryStatus,
      deleteSubmission,
    ]
  );

  return <DemoStoreContext.Provider value={value}>{children}</DemoStoreContext.Provider>;
}

export function useDemoStore(): DemoStoreContextValue {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) {
    throw new Error('useDemoStore must be used within a DemoStoreProvider');
  }
  return ctx;
}
