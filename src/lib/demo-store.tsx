'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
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
import type {
  ApplicationStatus,
  BannerItem,
  ContactEnquiryRecord,
  DemoStoreState,
  EnquiryStatus,
  JobApplicationRecord,
  Locale,
  ProjectItem,
  QuotationRequestRecord,
  QuotationStatus,
  SeoSettings,
  ServiceItem,
  ServiceStatus,
  SiteSettings,
  TestimonialItem,
  VacancyItem,
} from '@/types';

const STORAGE_KEY = 'shams_al_diyar_demo_store_v1';

function createInitialState(): DemoStoreState {
  const nowIso = '2026-02-15T09:00:00.000Z';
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

function maskEmail(email: string): string {
  const parts = email.split('@');
  if (parts.length !== 2) return '***@redacted.demo';
  const local = parts[0];
  const visible = local.slice(0, 1) || '*';
  return `${visible}***@${parts[1]}`;
}

function maskPhone(phone: string): string {
  const trimmed = phone.trim();
  if (trimmed.length <= 4) return '****';
  return `${trimmed.slice(0, 4)} **** ${trimmed.slice(-2)}`;
}

/**
 * Strips raw CV files and sensitive applicant PII before writing demo state to
 * browser localStorage so no private personal data or CV documents are stored
 * on the client disk.
 */
function sanitizeStateForStorage(state: DemoStoreState): DemoStoreState {
  return {
    ...state,
    jobApplications: state.jobApplications.map((app) => ({
      id: app.id,
      vacancyId: app.vacancyId,
      vacancyTitle: app.vacancyTitle,
      applicantName: app.applicantName.split(' ')[0]
        ? `${app.applicantName.split(' ')[0]} (Demo)`
        : 'Applicant (Demo)',
      email: maskEmail(app.email),
      phone: maskPhone(app.phone),
      whatsapp: app.whatsapp ? maskPhone(app.whatsapp) : undefined,
      department: app.department,
      qualifications: app.qualifications,
      yearsExperience: app.yearsExperience,
      currentLocation: app.currentLocation,
      cvFileName: app.cvFileName,
      cvFileSizeBytes: app.cvFileSizeBytes,
      cvMimeType: app.cvMimeType,
      status: app.status,
      submittedAt: app.submittedAt,
      isDemoRedacted: true,
    })),
    quotationRequests: state.quotationRequests.map((req) => ({
      ...req,
      email: maskEmail(req.email),
      phone: maskPhone(req.phone),
      whatsapp: req.whatsapp ? maskPhone(req.whatsapp) : undefined,
    })),
    contactEnquiries: state.contactEnquiries.map((enq) => ({
      ...enq,
      email: maskEmail(enq.email),
      phone: enq.phone ? maskPhone(enq.phone) : undefined,
    })),
  };
}

function generateId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${random}`;
}

export interface SubmitQuotationInput {
  clientName: string;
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
  attachmentNames?: { name: string; category: string; sizeBytes: number }[];
  scopeDetails: string;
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
  cvFileName?: string;
  cvFileSizeBytes?: number;
  cvMimeType?: string;
}

export interface SubmitContactEnquiryInput {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  preferredChannel?: 'phone' | 'email' | 'whatsapp';
}

export interface DemoStoreContextValue {
  state: DemoStoreState;
  isDemoMode: boolean;
  isHydrated: boolean;
  publishedServices: ServiceItem[];
  pendingServices: ServiceItem[];
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  addService: (service: Omit<ServiceItem, 'id' | 'createdAt' | 'updatedAt'>) => ServiceItem;
  updateService: (id: string, updates: Partial<ServiceItem>) => void;
  deleteService: (id: string) => void;
  setServiceStatus: (id: string, status: ServiceStatus) => void;
  addProject: (project: Omit<ProjectItem, 'id'>) => ProjectItem;
  updateProject: (id: string, updates: Partial<ProjectItem>) => void;
  deleteProject: (id: string) => void;
  addVacancy: (vacancy: Omit<VacancyItem, 'id' | 'postedAt'>) => VacancyItem;
  updateVacancy: (id: string, updates: Partial<VacancyItem>) => void;
  deleteVacancy: (id: string) => void;
  addTestimonial: (testimonial: Omit<TestimonialItem, 'id'>) => TestimonialItem;
  updateTestimonial: (id: string, updates: Partial<TestimonialItem>) => void;
  deleteTestimonial: (id: string) => void;
  addBanner: (banner: Omit<BannerItem, 'id'>) => BannerItem;
  updateBanner: (id: string, updates: Partial<BannerItem>) => void;
  deleteBanner: (id: string) => void;
  updateSiteSettings: (updates: Partial<SiteSettings>) => void;
  updateSeoSettings: (updates: Partial<SeoSettings>) => void;
  submitQuotation: (input: SubmitQuotationInput) => QuotationRequestRecord;
  updateQuotationStatus: (id: string, status: QuotationStatus) => void;
  submitJobApplication: (input: SubmitJobApplicationInput) => JobApplicationRecord;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => void;
  submitContactEnquiry: (input: SubmitContactEnquiryInput) => ContactEnquiryRecord;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => void;
  resetDemoData: () => void;
}

const DemoStoreContext = createContext<DemoStoreContextValue | null>(null);

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoStoreState>(createInitialState);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate safely on client after initial mount
  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<DemoStoreState>;
          const base = createInitialState();
          setState({
            ...base,
            ...parsed,
            siteSettings: {
              ...base.siteSettings,
              ...(parsed.siteSettings ?? {}),
            },
            seoSettings: {
              ...base.seoSettings,
              ...(parsed.seoSettings ?? {}),
            },
            services: Array.isArray(parsed.services) ? parsed.services : base.services,
            projects: Array.isArray(parsed.projects) ? parsed.projects : base.projects,
            industries: Array.isArray(parsed.industries) ? parsed.industries : base.industries,
            vacancies: Array.isArray(parsed.vacancies) ? parsed.vacancies : base.vacancies,
            testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : base.testimonials,
            banners: Array.isArray(parsed.banners) ? parsed.banners : base.banners,
            jobApplications: Array.isArray(parsed.jobApplications) ? parsed.jobApplications : [],
            quotationRequests: Array.isArray(parsed.quotationRequests) ? parsed.quotationRequests : [],
            contactEnquiries: Array.isArray(parsed.contactEnquiries) ? parsed.contactEnquiries : [],
          });
        }
      } catch {
        // Ignore malformed localStorage payload and continue with clean defaults
      } finally {
        if (!cancelled) {
          setIsHydrated(true);
        }
      }
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  // Persist sanitized non-sensitive state whenever state changes after hydration
  useEffect(() => {
    if (!isHydrated) return;
    try {
      const safePayload = sanitizeStateForStorage(state);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(safePayload));
    } catch {
      // Ignore storage quota or private-browsing errors
    }
  }, [state, isHydrated]);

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

  const addService = useCallback(
    (service: Omit<ServiceItem, 'id' | 'createdAt' | 'updatedAt'>): ServiceItem => {
      const now = new Date().toISOString();
      const created: ServiceItem = {
        ...service,
        id: generateId('srv'),
        createdAt: now,
        updatedAt: now,
      };
      setState((prev) => ({
        ...prev,
        services: [...prev.services, created].sort((a, b) => a.order - b.order),
        lastUpdatedAt: now,
      }));
      return created;
    },
    []
  );

  const updateService = useCallback((id: string, updates: Partial<ServiceItem>) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      services: prev.services
        .map((item) => (item.id === id ? { ...item, ...updates, updatedAt: now } : item))
        .sort((a, b) => a.order - b.order),
      lastUpdatedAt: now,
    }));
  }, []);

  const deleteService = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      services: prev.services.filter((item) => item.id !== id),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const setServiceStatus = useCallback((id: string, status: ServiceStatus) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      services: prev.services.map((item) =>
        item.id === id ? { ...item, status, updatedAt: now } : item
      ),
      lastUpdatedAt: now,
    }));
  }, []);

  const addProject = useCallback((project: Omit<ProjectItem, 'id'>): ProjectItem => {
    const created: ProjectItem = { ...project, id: generateId('prj') };
    setState((prev) => ({
      ...prev,
      projects: [created, ...prev.projects],
      lastUpdatedAt: new Date().toISOString(),
    }));
    return created;
  }, []);

  const updateProject = useCallback((id: string, updates: Partial<ProjectItem>) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((item) => (item.id === id ? { ...item, ...updates } : item)),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const deleteProject = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const addVacancy = useCallback((vacancy: Omit<VacancyItem, 'id' | 'postedAt'>): VacancyItem => {
    const now = new Date().toISOString();
    const created: VacancyItem = { ...vacancy, id: generateId('vac'), postedAt: now };
    setState((prev) => ({
      ...prev,
      vacancies: [created, ...prev.vacancies],
      lastUpdatedAt: now,
    }));
    return created;
  }, []);

  const updateVacancy = useCallback((id: string, updates: Partial<VacancyItem>) => {
    setState((prev) => ({
      ...prev,
      vacancies: prev.vacancies.map((item) => (item.id === id ? { ...item, ...updates } : item)),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const deleteVacancy = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      vacancies: prev.vacancies.filter((item) => item.id !== id),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const addTestimonial = useCallback((testimonial: Omit<TestimonialItem, 'id'>): TestimonialItem => {
    const created: TestimonialItem = { ...testimonial, id: generateId('tst') };
    setState((prev) => ({
      ...prev,
      testimonials: [created, ...prev.testimonials],
      lastUpdatedAt: new Date().toISOString(),
    }));
    return created;
  }, []);

  const updateTestimonial = useCallback((id: string, updates: Partial<TestimonialItem>) => {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const deleteTestimonial = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((item) => item.id !== id),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const addBanner = useCallback((banner: Omit<BannerItem, 'id'>): BannerItem => {
    const created: BannerItem = { ...banner, id: generateId('bnr') };
    setState((prev) => ({
      ...prev,
      banners: [created, ...prev.banners],
      lastUpdatedAt: new Date().toISOString(),
    }));
    return created;
  }, []);

  const updateBanner = useCallback((id: string, updates: Partial<BannerItem>) => {
    setState((prev) => ({
      ...prev,
      banners: prev.banners.map((item) => (item.id === id ? { ...item, ...updates } : item)),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const deleteBanner = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      banners: prev.banners.filter((item) => item.id !== id),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const updateSiteSettings = useCallback((updates: Partial<SiteSettings>) => {
    setState((prev) => ({
      ...prev,
      siteSettings: {
        ...prev.siteSettings,
        ...updates,
        socialLinks: updates.socialLinks
          ? { ...(prev.siteSettings.socialLinks ?? {}), ...updates.socialLinks }
          : prev.siteSettings.socialLinks,
        contentOverrides: updates.contentOverrides
          ? { ...(prev.siteSettings.contentOverrides ?? {}), ...updates.contentOverrides }
          : prev.siteSettings.contentOverrides,
      },
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const updateSeoSettings = useCallback((updates: Partial<SeoSettings>) => {
    setState((prev) => ({
      ...prev,
      seoSettings: { ...prev.seoSettings, ...updates },
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const submitQuotation = useCallback(
    (input: SubmitQuotationInput): QuotationRequestRecord => {
      const now = new Date().toISOString();
      const record: QuotationRequestRecord = {
        ...input,
        id: generateId('qt'),
        referenceCode: `SAD-QT-${Math.floor(100000 + Math.random() * 900000)}`,
        status: 'new',
        submittedAt: now,
      };
      setState((prev) => ({
        ...prev,
        quotationRequests: [record, ...prev.quotationRequests],
        lastUpdatedAt: now,
      }));
      return record;
    },
    []
  );

  const updateQuotationStatus = useCallback((id: string, status: QuotationStatus) => {
    setState((prev) => ({
      ...prev,
      quotationRequests: prev.quotationRequests.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const submitJobApplication = useCallback(
    (input: SubmitJobApplicationInput): JobApplicationRecord => {
      const now = new Date().toISOString();
      const record: JobApplicationRecord = {
        ...input,
        id: generateId('app'),
        status: 'submitted',
        submittedAt: now,
        isDemoRedacted: true,
      };
      setState((prev) => ({
        ...prev,
        jobApplications: [record, ...prev.jobApplications],
        lastUpdatedAt: now,
      }));
      return record;
    },
    []
  );

  const updateApplicationStatus = useCallback((id: string, status: ApplicationStatus) => {
    setState((prev) => ({
      ...prev,
      jobApplications: prev.jobApplications.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const submitContactEnquiry = useCallback(
    (input: SubmitContactEnquiryInput): ContactEnquiryRecord => {
      const now = new Date().toISOString();
      const record: ContactEnquiryRecord = {
        ...input,
        id: generateId('enq'),
        status: 'new',
        submittedAt: now,
      };
      setState((prev) => ({
        ...prev,
        contactEnquiries: [record, ...prev.contactEnquiries],
        lastUpdatedAt: now,
      }));
      return record;
    },
    []
  );

  const updateEnquiryStatus = useCallback((id: string, status: EnquiryStatus) => {
    setState((prev) => ({
      ...prev,
      contactEnquiries: prev.contactEnquiries.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
      lastUpdatedAt: new Date().toISOString(),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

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
      setLocale,
      toggleLocale,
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
      resetDemoData,
    }),
    [
      state,
      isHydrated,
      publishedServices,
      pendingServices,
      setLocale,
      toggleLocale,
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
      resetDemoData,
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
