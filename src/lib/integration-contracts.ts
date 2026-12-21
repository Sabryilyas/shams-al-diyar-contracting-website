/**
 * Future Backend Integration Contracts
 * -----------------------------------------------------------------------------
 * Shams Al Diyar Contracting currently runs with DEMO_MODE = true (see
 * `src/lib/constants.ts`) and browser-side non-sensitive persistence via
 * `src/lib/demo-store.tsx`.
 *
 * When transitioning to production infrastructure (e.g., PostgreSQL/Prisma,
 * S3/R2 object storage, NextAuth/Clerk, and Resend/SMTP), implement each
 * contract below in server-side route handlers or server actions and wire
 * them into `IntegrationInterfaces` without breaking UI components.
 */

import type {
  ApplicationApiContract,
  AuthProviderContract,
  AuthSession,
  ContactApiContract,
  ContactEnquiryRecord,
  DatabaseRepositoryContract,
  EmailNotificationContract,
  EmailNotificationPayload,
  FileStorageContract,
  IntegrationInterfaces,
  JobApplicationRecord,
  ProjectItem,
  QuotationApiContract,
  QuotationRequestRecord,
  SeoSettings,
  ServiceItem,
  SiteSettings,
  StoredFileDescriptor,
  VacancyItem,
} from '@/types';

export type {
  ApplicationApiContract,
  AuthProviderContract,
  AuthSession,
  ContactApiContract,
  DatabaseRepositoryContract,
  EmailNotificationContract,
  EmailNotificationPayload,
  FileStorageContract,
  IntegrationInterfaces,
  QuotationApiContract,
  StoredFileDescriptor,
};

/**
 * Expected REST / Server Action endpoints when backend mode is enabled.
 * Kept as a single reference map so frontend hooks and future API routes stay aligned.
 */
export const BACKEND_API_ROUTES = {
  auth: {
    signIn: '/api/auth/signin',
    signOut: '/api/auth/signout',
    session: '/api/auth/session',
  },
  cms: {
    services: '/api/cms/services',
    projects: '/api/cms/projects',
    vacancies: '/api/cms/vacancies',
    settings: '/api/cms/settings',
    seo: '/api/cms/seo',
  },
  submissions: {
    quotations: '/api/submissions/quotations',
    applications: '/api/submissions/applications',
    contact: '/api/submissions/contact',
  },
  storage: {
    uploadCv: '/api/storage/cv-upload',
    signedDownload: '/api/storage/signed-url',
  },
} as const;

/**
 * CV upload validation policy shared between client forms and future server
 * FileStorageContract implementations.
 */
export const CV_UPLOAD_POLICY = {
  maxFileSizeBytes: 5 * 1024 * 1024, // 5 MB
  allowedMimeTypes: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ],
  allowedExtensions: ['.pdf', '.doc', '.docx'],
} as const;

/**
 * Unimplemented stub factory illustrating how production adapters will satisfy
 * `IntegrationInterfaces`. Not called while `DEMO_MODE` is `true`.
 */
export function createUninitializedBackendAdapter(): IntegrationInterfaces {
  const notConfigured = (contractName: string): never => {
    throw new Error(
      `[IntegrationContracts] ${contractName} is not wired because DEMO_MODE=true. Implement server adapters before disabling demo mode.`
    );
  };

  return {
    auth: {
      signInWithCredentials: async (): Promise<AuthSession> => notConfigured('AuthProviderContract.signInWithCredentials'),
      signOut: async (): Promise<void> => notConfigured('AuthProviderContract.signOut'),
      getCurrentSession: async (): Promise<AuthSession | null> => null,
    },
    database: {
      listServices: async (): Promise<ServiceItem[]> => notConfigured('DatabaseRepositoryContract.listServices'),
      upsertService: async (): Promise<ServiceItem> => notConfigured('DatabaseRepositoryContract.upsertService'),
      deleteService: async (): Promise<void> => notConfigured('DatabaseRepositoryContract.deleteService'),
      listProjects: async (): Promise<ProjectItem[]> => notConfigured('DatabaseRepositoryContract.listProjects'),
      upsertProject: async (): Promise<ProjectItem> => notConfigured('DatabaseRepositoryContract.upsertProject'),
      listVacancies: async (): Promise<VacancyItem[]> => notConfigured('DatabaseRepositoryContract.listVacancies'),
      upsertVacancy: async (): Promise<VacancyItem> => notConfigured('DatabaseRepositoryContract.upsertVacancy'),
      getSiteSettings: async (): Promise<SiteSettings> => notConfigured('DatabaseRepositoryContract.getSiteSettings'),
      updateSiteSettings: async (): Promise<SiteSettings> => notConfigured('DatabaseRepositoryContract.updateSiteSettings'),
      getSeoSettings: async (): Promise<SeoSettings> => notConfigured('DatabaseRepositoryContract.getSeoSettings'),
      updateSeoSettings: async (): Promise<SeoSettings> => notConfigured('DatabaseRepositoryContract.updateSeoSettings'),
    },
    storage: {
      uploadCvDocument: async (): Promise<StoredFileDescriptor> => notConfigured('FileStorageContract.uploadCvDocument'),
      getSignedDownloadUrl: async (): Promise<string> => notConfigured('FileStorageContract.getSignedDownloadUrl'),
      deleteStoredFile: async (): Promise<void> => notConfigured('FileStorageContract.deleteStoredFile'),
    },
    email: {
      sendNotification: async (): Promise<{ messageId: string }> =>
        notConfigured('EmailNotificationContract.sendNotification'),
    },
    quotations: {
      submitQuotation: async (): Promise<QuotationRequestRecord> => notConfigured('QuotationApiContract.submitQuotation'),
      listQuotations: async (): Promise<QuotationRequestRecord[]> => notConfigured('QuotationApiContract.listQuotations'),
      updateQuotationStatus: async (): Promise<QuotationRequestRecord> =>
        notConfigured('QuotationApiContract.updateQuotationStatus'),
    },
    applications: {
      submitApplication: async (): Promise<JobApplicationRecord> =>
        notConfigured('ApplicationApiContract.submitApplication'),
      listApplications: async (): Promise<JobApplicationRecord[]> =>
        notConfigured('ApplicationApiContract.listApplications'),
      updateApplicationStatus: async (): Promise<JobApplicationRecord> =>
        notConfigured('ApplicationApiContract.updateApplicationStatus'),
    },
    contact: {
      submitEnquiry: async (): Promise<ContactEnquiryRecord> => notConfigured('ContactApiContract.submitEnquiry'),
      listEnquiries: async (): Promise<ContactEnquiryRecord[]> => notConfigured('ContactApiContract.listEnquiries'),
      updateEnquiryStatus: async (): Promise<ContactEnquiryRecord> =>
        notConfigured('ContactApiContract.updateEnquiryStatus'),
    },
  };
}
