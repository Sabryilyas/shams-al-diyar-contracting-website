export type Locale = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface LocalizedStringList {
  en: string[];
  ar: string[];
}

export type ServiceStatus = 'published' | 'pending_approval';

export interface ServiceItem {
  id: string;
  slug: string;
  order: number;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  category: LocalizedText;
  deliverables: LocalizedStringList;
  specifications?: LocalizedStringList;
  image: string;
  iconName: string;
  status: ServiceStatus;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ProjectStatus = 'completed' | 'ongoing' | 'upcoming';

export interface ProjectItem {
  id: string;
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  sector: string;
  location: LocalizedText;
  status: ProjectStatus;
  year?: string;
  clientType?: LocalizedText;
  scope: LocalizedStringList;
  summary: LocalizedText;
  image: string;
  gallery?: string[];
  beforeImage?: string;
  afterImage?: string;
  startDate?: string;
  completionDate?: string;
  clientName?: string;
  featured?: boolean;
  isCaseStudy?: boolean;
}

export interface IndustryItem {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedStringList;
  image: string;
  iconName: string;
}

export type EmploymentType = 'full_time' | 'contract' | 'part_time';

export interface VacancyItem {
  id: string;
  slug: string;
  title: LocalizedText;
  department: LocalizedText;
  location: LocalizedText;
  employmentType: EmploymentType;
  experienceRequired: LocalizedText;
  summary: LocalizedText;
  responsibilities: LocalizedStringList;
  requirements: LocalizedStringList;
  isOpen: boolean;
  postedAt: string;
}

export type ApplicationStatus =
  | 'submitted'
  | 'under_review'
  | 'shortlisted'
  | 'archived';

export interface AttachmentMeta {
  id: string;
  name: string;
  category?: string;
  sizeBytes: number;
  mimeType: string;
}

export type AdminRole = 'admin' | 'editor' | 'hr_reviewer' | 'disabled';

export interface AdminStaffMember {
  email: string;
  name?: string;
  role: AdminRole;
  avatarUrl?: string;
  lastLoginAt?: string;
  createdAt: string;
}

export interface JobApplicationRecord {
  id: string;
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
  status: ApplicationStatus;
  submittedAt: string;
  /** True when stored in browser demo mode without raw PII/CV binary persistence */
  isDemoRedacted?: boolean;
}

export type QuotationStatus = 'new' | 'reviewing' | 'quoted' | 'closed';

export interface QuotationRequestRecord {
  id: string;
  referenceCode: string;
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
  status: QuotationStatus;
  submittedAt: string;
}

export type EnquiryStatus = 'new' | 'responded' | 'archived';

export interface ContactEnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  preferredChannel?: 'phone' | 'email' | 'whatsapp';
  status: EnquiryStatus;
  submittedAt: string;
}

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  authorName: LocalizedText;
  roleOrCompany: LocalizedText;
  projectType?: LocalizedText;
  rating?: number;
  visible: boolean;
}

export type BannerPlacement =
  | 'top_announcement'
  | 'hero_highlight'
  | 'careers_notice'
  | 'quotation_cta';

export interface BannerItem {
  id: string;
  placement: BannerPlacement;
  title: LocalizedText;
  subtitle?: LocalizedText;
  ctaLabel?: LocalizedText;
  ctaHref?: string;
  active: boolean;
  variant?: 'navy' | 'gold' | 'surface';
}

export interface SiteSettings {
  companyName: LocalizedText;
  slogan: LocalizedText;
  phone: string;
  whatsappUrl: string;
  email: string;
  address: LocalizedText;
  cityCountry: LocalizedText;
  foundedSriLankaYear: number;
  establishedQatarYear: number;
  ownerName: string;
  showDemoBanner: boolean;
  defaultLocale: Locale;
  workingHours?: LocalizedText;
  socialLinks?: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    x?: string;
  };
  contentOverrides?: {
    heroHeadline?: LocalizedText;
    heroSubheadline?: LocalizedText;
    aboutStory?: LocalizedText;
    mission?: LocalizedText;
    vision?: LocalizedText;
  };
  maintenanceNotice?: LocalizedText;
}

export interface SeoSettings {
  defaultTitle: LocalizedText;
  titleTemplate: string;
  defaultDescription: LocalizedText;
  keywords: LocalizedStringList;
  ogImage: string;
  canonicalBaseUrl: string;
}

export interface PublicBootstrapData {
  services: ServiceItem[];
  projects: ProjectItem[];
  industries: IndustryItem[];
  vacancies: VacancyItem[];
  testimonials: TestimonialItem[];
  banners: BannerItem[];
  siteSettings: SiteSettings;
  seoSettings: SeoSettings;
}

export interface AdminOverviewData extends PublicBootstrapData {
  jobApplications: JobApplicationRecord[];
  quotationRequests: QuotationRequestRecord[];
  contactEnquiries: ContactEnquiryRecord[];
  staff: AdminStaffMember[];
}

export interface DemoStoreState {
  locale: Locale;
  services: ServiceItem[];
  projects: ProjectItem[];
  industries: IndustryItem[];
  vacancies: VacancyItem[];
  testimonials: TestimonialItem[];
  banners: BannerItem[];
  siteSettings: SiteSettings;
  seoSettings: SeoSettings;
  jobApplications: JobApplicationRecord[];
  quotationRequests: QuotationRequestRecord[];
  contactEnquiries: ContactEnquiryRecord[];
  lastUpdatedAt: string;
}

// ============================================================================
// Future Backend Integration Interfaces
// ============================================================================

export interface AuthSession {
  userId: string;
  email: string;
  role: 'admin' | 'editor' | 'hr_reviewer';
  displayName: string;
  expiresAt: string;
}

export interface AuthProviderContract {
  signInWithCredentials(email: string, password: string): Promise<AuthSession>;
  signOut(): Promise<void>;
  getCurrentSession(): Promise<AuthSession | null>;
}

export interface StoredFileDescriptor {
  fileKey: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  checksumSha256?: string;
  uploadedAt: string;
}

export interface FileStorageContract {
  uploadCvDocument(file: File, applicationId: string): Promise<StoredFileDescriptor>;
  getSignedDownloadUrl(fileKey: string, expiresInSeconds?: number): Promise<string>;
  deleteStoredFile(fileKey: string): Promise<void>;
}

export interface EmailNotificationPayload {
  to: string[];
  replyTo?: string;
  subject: string;
  templateId:
    | 'quotation_confirmation'
    | 'quotation_internal_alert'
    | 'application_confirmation'
    | 'application_internal_alert'
    | 'contact_enquiry_alert';
  variables: Record<string, string | number | boolean>;
}

export interface EmailNotificationContract {
  sendNotification(payload: EmailNotificationPayload): Promise<{ messageId: string }>;
}

export interface DatabaseRepositoryContract {
  listServices(options?: { includePending?: boolean }): Promise<ServiceItem[]>;
  upsertService(service: ServiceItem): Promise<ServiceItem>;
  deleteService(serviceId: string): Promise<void>;
  listProjects(): Promise<ProjectItem[]>;
  upsertProject(project: ProjectItem): Promise<ProjectItem>;
  listVacancies(options?: { openOnly?: boolean }): Promise<VacancyItem[]>;
  upsertVacancy(vacancy: VacancyItem): Promise<VacancyItem>;
  getSiteSettings(): Promise<SiteSettings>;
  updateSiteSettings(settings: SiteSettings): Promise<SiteSettings>;
  getSeoSettings(): Promise<SeoSettings>;
  updateSeoSettings(seo: SeoSettings): Promise<SeoSettings>;
}

export interface QuotationApiContract {
  submitQuotation(
    input: Omit<QuotationRequestRecord, 'id' | 'referenceCode' | 'status' | 'submittedAt'>
  ): Promise<QuotationRequestRecord>;
  listQuotations(): Promise<QuotationRequestRecord[]>;
  updateQuotationStatus(
    id: string,
    status: QuotationRequestRecord['status']
  ): Promise<QuotationRequestRecord>;
}

export interface ApplicationApiContract {
  submitApplication(
    input: Omit<JobApplicationRecord, 'id' | 'status' | 'submittedAt' | 'isDemoRedacted'>,
    cvFile?: File
  ): Promise<JobApplicationRecord>;
  listApplications(): Promise<JobApplicationRecord[]>;
  updateApplicationStatus(
    id: string,
    status: JobApplicationRecord['status']
  ): Promise<JobApplicationRecord>;
}

export interface ContactApiContract {
  submitEnquiry(
    input: Omit<ContactEnquiryRecord, 'id' | 'status' | 'submittedAt'>
  ): Promise<ContactEnquiryRecord>;
  listEnquiries(): Promise<ContactEnquiryRecord[]>;
  updateEnquiryStatus(
    id: string,
    status: ContactEnquiryRecord['status']
  ): Promise<ContactEnquiryRecord>;
}

export interface IntegrationInterfaces {
  auth: AuthProviderContract;
  database: DatabaseRepositoryContract;
  storage: FileStorageContract;
  email: EmailNotificationContract;
  quotations: QuotationApiContract;
  applications: ApplicationApiContract;
  contact: ContactApiContract;
}
