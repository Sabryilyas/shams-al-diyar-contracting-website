# Content & Pre-Launch Approval Checklist — Shams Al Diyar Contracting

This register lists every item in the **Shams Al Diyar Contracting** website that is currently structured as a placeholder, template, or awaiting verification and requires **formal management / legal sign-off** prior to production launch.

Per the strict no-fabrication policy, no unverified claims, registration numbers, projects, vacancies, testimonials, working hours, or social links have been invented.

---

## Summary Status Table

| # | Area | Current Codebase State | Owner / Approver | Status |
| :-: | :--- | :--- | :--- | :---: |
| 1 | 6 Broader Service Categories | Marked `status: 'pending_approval'` in `src/lib/constants.ts` | Management | Pending Approval |
| 2 | Native Arabic Translation Review | Full AR copy in `src/i18n/dictionaries.ts`, `constants.ts`, `corporate-content.ts` | Bilingual Management Reviewer | Pending Review |
| 3 | Business Hours, Social Links & CR/Licenses | `workingHours: undefined`, `socialLinks: {}`, `CERTIFICATION_PLACEHOLDERS` | Management / Admin | Awaiting Documents |
| 4 | Real Projects, Site Photos & Testimonials | `SEED_PROJECTS = []`, `SEED_TESTIMONIALS = []` | Management / Site Engineers | Awaiting Real Assets |
| 5 | Live Vacancies & Recruitment Safety/Anti-Fee Notice | `SEED_VACANCIES = []`, `CAREER_ROLE_CATEGORIES`, Privacy Notice | Management / HR | Pending Confirmation |
| 6 | Privacy Policy & Terms of Use | Structured templates with `pendingApprovalBadge` notice | Management / Legal Counsel | Pending Legal Sign-Off |
| 7 | Production Canonical Domain & SEO | Placeholder `'https://shamsaldiyar.qa'` in `DEFAULT_SEO_SETTINGS` | Management / IT | Pending Domain Confirmation |

---

## 1. Broader Service Categories (`pending_approval`)

While all **12 documented Company Profile services** (`order: 1–12` in `src/lib/constants.ts`) are `status: 'published'`, the **6 broader category groupings** below are structured as templates with `status: 'pending_approval'` and display a `"Pending Management Approval"` banner until confirmed:

| ID | Slug | Title (EN / AR) | Notes for Management |
| :--- | :--- | :--- | :--- |
| `srv-tpl-general-contracting` | `general-contracting` | General Contracting / المقاولات العامة | Confirm whether to offer as a standalone turnkey contracting package or keep strictly as navigation. |
| `srv-tpl-civil-construction` | `civil-construction` | Civil Construction / الأعمال المدنية والإنشائية | Confirm grouping of Building Construction, Masonry & Plastering, Steel & Metal Works, and Shuttering Carpentry. |
| `srv-tpl-renovation-fit-out` | `renovation-and-fit-out` | Renovation & Fit-Out / التجديد والتشطيبات الداخلية | Confirm grouping of Gypsum & Partitions, Painting & Tiles, Waterproofing, and Furniture Carpentry. |
| `srv-tpl-mep-works` | `mep-works` | MEP Works / الأعمال الكهروميكانيكية | Confirm combined Electrical & Plumbing service packaging and whether HVAC scope should be added or excluded. |
| `srv-tpl-facility-maintenance` | `facility-maintenance` | Facility Maintenance / صيانة المرافق والعقارات | Confirm AMC (Annual Maintenance Contract) positioning vs. on-demand Building Maintenance. |
| `srv-tpl-cleaning-manpower` | `cleaning-and-manpower-supply` | Cleaning & Manpower Supply / خدمات النظافة وتوريد الأيدي العاملة | **Requires Qatar CR activity & licensing confirmation** before public activation. |

- Also review `ADDITIONAL_SUPPORT_WORKS` in `src/data/corporate-content.ts` (paving/interlock repairs, concrete patching, sealant replacement, interior refurbishment, MEP reinstatement) to confirm exact scope wording.

---

## 2. Native Arabic Translation Management Review

- Review all Arabic copy in `src/i18n/dictionaries.ts`, `src/lib/constants.ts`, and `src/data/corporate-content.ts` with a native Arabic construction/contracting reviewer in Qatar.
- Verify:
  - Company name (`شمس الديار للمقاولات`) and slogan (`مبنية على الخبرة.`)
  - Qatar-accurate trade terminology (e.g., `نجارة الشدات الخشبية والطوبار`, `الأعمال الكهروميكانيكية`, `العزل المائي`, `مصدات السيارات والبردورات`)
  - Formal tone on `/ar/legal/privacy`, `/ar/legal/terms`, `/ar/careers`, and `/ar/request-quote`
  - Consistent use of Doha address formatting (`الطابق 1، شقة 3، مبنى 6، شارع 652، الدوحة، قطر`) and RTL layout spacing across mobile and desktop.

---

## 3. Business Hours, Social Media URLs & Regulatory Documents

### 3.1 Working Hours (`SiteSettings.workingHours`)
- Currently `undefined` in `DEFAULT_SITE_SETTINGS` (`src/lib/constants.ts`); Contact page displays `"To be confirmed by management"` / `"سيتم تأكيد ساعات العمل من قبل الإدارة"`.
- **Action:** Management to confirm official Doha office & site inquiry hours (EN & AR), e.g., Sunday–Thursday and Saturday timings.

### 3.2 Official Social Media Accounts (`SiteSettings.socialLinks`)
- Currently `{}` (`linkedin`, `instagram`, `facebook`, `x` unset); Contact page displays `"Official social media links to be confirmed by management"`.
- **Action:** Provide verified company URLs only once official corporate profiles exist.

### 3.3 Commercial Registration, Licenses & Certifications (`CERTIFICATION_PLACEHOLDERS`)
- `src/data/corporate-content.ts` and `src/i18n/dictionaries.ts` (`about.licenses` & `qualitySafety.certifications`) list three placeholders marked `status: 'awaiting_documents'`:
  1. `cert-cr` — **Qatar Commercial Registration (CR)** (Ministry of Commerce and Industry)
  2. `cert-municipality` — **Trade License & Municipal Approvals** (Doha Municipality / Licensing Authority)
  3. `cert-quality-hse` — **Quality, HSE & Insurance Certificates** (only if/when formally issued; no unverified ISO badges are displayed)
- **Action:** Supply official registration numbers, permitted activities list, and scanned/PDF certificates if intended for public publication.
- **Optional:** Confirm exact GPS coordinates / Google Maps Place URL for `Floor 1, Apartment 3, Building 6, Street 652, Doha, Qatar`.

---

## 4. Real Project Case Studies, Photographs & Client Testimonials

### 4.1 Projects Portfolio (`SEED_PROJECTS = []`)
- Currently empty; `/en/projects`, `/ar/projects`, and the homepage portfolio section display a transparent empty state explaining that only verified, client-approved projects are published.
- **Action:** Supply real project titles (EN/AR), Doha locations, sector, year, start/completion dates, executed scope, authentic site photography, optional before/after photos, and client sign-off where client names are shown.

### 4.2 Stock Photography vs. Authentic Site Assets
- As documented in [`docs/ASSET_CREDITS.md`](ASSET_CREDITS.md), the 24 non-brand photographs under `public/images/{hero,about,quality,services,industries}/` are licensed editorial stock images representing trades and target sectors—**not** past client projects.
- **Action:** Replace or supplement illustrative trade images with authentic Shams Al Diyar site/team photography as Doha operations progress.

### 4.3 Client Testimonials (`SEED_TESTIMONIALS = []`)
- Currently empty; homepage testimonials section remains hidden/empty until real client endorsements are approved.
- **Action:** Collect written, verifiable client testimonials (EN/AR quote, author name, role/company, project type) with explicit permission to publish.

---

## 5. Job Vacancies & Recruitment Safety / Anti-Fee Notice

### 5.1 Active Vacancies (`SEED_VACANCIES = []`)
- `/en/careers` and `/ar/careers` currently render **`NO CURRENT VACANCIES`** (`لا توجد وظائف شاغرة حالياً`) with an option to submit a **General CV**.
- `CAREER_ROLE_CATEGORIES` in `src/data/corporate-content.ts` (Site Supervisor, Civil/MEP Technician, Mason/Plasterer, Steel Fabricator, Quantity Surveyor, HSE Personnel, Administrative Personnel) are explicitly badged `"Example Category — Subject to Management Approval"`.
- **Action:** Confirm when specific vacancies open and provide exact job titles, requirements, experience levels, and employment types (`full_time`, `contract`, `part_time`).

### 5.2 Recruitment Privacy & Anti-Fee Safety Notice
- `CareersApplicationForm` currently displays a **Recruitment Privacy Notice** (`careers.form.privacyTitle` / `privacyText`) clarifying how applicant CVs and contact data are handled.
- **Action before live recruitment launch:**
  - Management & HR to approve an explicit **Anti-Fee / Recruitment Safety Notice** (in English and Arabic) stating that Shams Al Diyar Contracting **never** charges recruitment, visa, or placement fees to job applicants and conducts hiring solely through official company channels (`+974 7064 9127` / `shamsaldiyar2026@gmail.com` or official corporate domain email).
  - Verify compliance with Qatar Labour Law and Ministry of Labour recruitment guidelines.

---

## 6. Legal Pages Sign-Off (Privacy Policy & Terms of Use)

Both `/[lang]/legal/privacy` and `/[lang]/legal/terms` currently display:
- Badge: `"Pending Management Approval"` / `"بانتظار اعتماد الإدارة"`
- Notice banner: `"Corporate Template — Pending Management & Legal Approval"`
- Date label: `"Template Version — Pending Formal Publication Date"`

**Action before launch:**
- [ ] Have Qatar legal counsel review and finalize the **Privacy Policy**—particularly covering data controller identity (CR details), Qatar Personal Data Privacy Protection Law (Law No. 13 of 2016), CV retention periods, quotation attachment confidentiality, and analytics/cookies (if added later).
- [ ] Have legal counsel review and finalize **Terms of Use** (non-binding quotation disclaimer, governing law in the State of Qatar, intellectual property).
- [ ] Remove the `Pending Management Approval` badge and banner once signed off and insert the formal effective date.

---

## 7. Production Canonical Domain & SEO Configuration

- `DEFAULT_SEO_SETTINGS.canonicalBaseUrl` in `src/lib/constants.ts` currently uses the placeholder **`https://shamsaldiyar.qa`**.
- This domain is referenced by:
  - `src/app/layout.tsx` (`metadataBase`)
  - `src/seo/metadata.ts` (`canonical`, `hreflang` `en`/`ar`/`x-default`, Open Graph URLs, Schema.org `Organization` / `GeneralContractor` JSON-LD)
  - `src/app/sitemap.ts` (`/sitemap.xml`)
  - `src/app/robots.ts` (`/robots.txt`)
- **Action:**
  - [ ] Confirm the official registered domain name (`.qa`, `.com.qa`, or `.com`) and update `DEFAULT_SEO_SETTINGS.canonicalBaseUrl` (or `NEXT_PUBLIC_SITE_URL` once backend/env config is wired).
  - [ ] Confirm official corporate email address if transitioning from `shamsaldiyar2026@gmail.com` to a custom domain address (e.g., `info@shamsaldiyar.qa`).
  - [ ] Confirm the Open Graph share image (`DEFAULT_SEO_SETTINGS.ogImage`, currently `BRAND_ASSETS.logo`) and approve search titles/descriptions in both English and Arabic.
