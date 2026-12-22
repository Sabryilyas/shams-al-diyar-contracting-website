'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, FileCheck2, Send } from 'lucide-react';
import { useForm, useWatch } from 'react-hook-form';
import { FileUploader } from '@/components/shared/FileUploader';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS, COMPANY_FACTS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import { uploadFileToServer } from '@/lib/upload-client';
import type { AttachmentMeta, Locale, QuotationRequestRecord } from '@/types';
import {
  createQuotationFormSchema,
  detectAttachmentCategory,
  QUOTATION_ACCEPTED_EXTENSIONS,
  QUOTATION_MAX_FILES,
  validateQuotationFile,
  type QuotationFormValues,
} from '@/validation/forms';

export interface QuotationFormProps {
  locale: Locale;
  initialServiceSlug?: string;
}

export function QuotationForm({ locale, initialServiceSlug }: QuotationFormProps) {
  const dict = getDictionary(locale);
  const t = dict.quotation.form;
  const { state, publishedServices, submitQuotation } = useDemoStore();
  const isAr = locale === 'ar';

  const schema = useMemo(() => createQuotationFormSchema(locale), [locale]);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<QuotationRequestRecord | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const preselectedServiceId = useMemo(() => {
    if (!initialServiceSlug) return undefined;
    const match = state.services.find(
      (s) => s.slug === initialServiceSlug || s.id === initialServiceSlug
    );
    return match?.id;
  }, [initialServiceSlug, state.services]);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuotationFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      clientName: '',
      contactPerson: '',
      companyName: '',
      phone: '',
      whatsapp: '',
      email: '',
      projectLocation: '',
      industrySector: '',
      serviceIds: preselectedServiceId ? [preselectedServiceId] : [],
      estimatedAreaSqm: '',
      expectedStartDate: '',
      budgetRange: '',
      scopeDetails: '',
      consent: false,
    },
  });

  useEffect(() => {
    if (!preselectedServiceId) return;
    setValue('serviceIds', [preselectedServiceId], { shouldValidate: false });
  }, [preselectedServiceId, setValue]);

  const watchedServiceIds = useWatch({ control, name: 'serviceIds' });
  const selectedServiceIds = watchedServiceIds ?? [];

  const toggleService = (serviceId: string) => {
    const exists = selectedServiceIds.includes(serviceId);
    const next = exists
      ? selectedServiceIds.filter((id) => id !== serviceId)
      : [...selectedServiceIds, serviceId];
    setValue('serviceIds', next, { shouldValidate: true });
  };

  const onSubmit = async (values: QuotationFormValues) => {
    setSubmitError(null);
    setUploadStatus(null);
    try {
      for (const file of attachments) {
        const res = validateQuotationFile(file, locale);
        if (!res.valid) {
          setSubmitError(res.error ?? dict.validation.attachmentInvalidType);
          return;
        }
      }

      const uploadedAttachments: AttachmentMeta[] = [];
      for (let i = 0; i < attachments.length; i++) {
        const file = attachments[i];
        const category = detectAttachmentCategory(file);
        setUploadStatus(
          isAr
            ? `جارٍ رفع المرفق ${i + 1} من ${attachments.length}...`
            : `Uploading attachment ${i + 1} of ${attachments.length}...`
        );
        const uploaded = await uploadFileToServer(file, category);
        uploadedAttachments.push(uploaded);
      }
      setUploadStatus(null);

      const attachmentNames = uploadedAttachments.map((att) => ({
        name: att.name,
        category: att.category ?? 'document',
        sizeBytes: att.sizeBytes,
      }));

      const record = await submitQuotation({
        clientName: values.clientName,
        contactPerson: values.contactPerson,
        companyName: values.companyName || undefined,
        email: values.email,
        phone: values.phone,
        whatsapp: values.whatsapp || undefined,
        serviceIds: values.serviceIds,
        industrySector: values.industrySector || undefined,
        projectLocation: values.projectLocation,
        estimatedAreaSqm: values.estimatedAreaSqm || undefined,
        expectedStartDate: values.expectedStartDate || undefined,
        budgetRange: values.budgetRange || undefined,
        attachments: uploadedAttachments.length > 0 ? uploadedAttachments : undefined,
        attachmentNames: attachmentNames.length > 0 ? attachmentNames : undefined,
        scopeDetails: values.scopeDetails,
        consent: values.consent,
      });

      setSubmittedRecord(record);
      setAttachments([]);
      reset({
        clientName: '',
        contactPerson: '',
        companyName: '',
        phone: '',
        whatsapp: '',
        email: '',
        projectLocation: '',
        industrySector: '',
        serviceIds: [],
        estimatedAreaSqm: '',
        expectedStartDate: '',
        budgetRange: '',
        scopeDetails: '',
        consent: false,
      });
    } catch (err) {
      setUploadStatus(null);
      setSubmitError(err instanceof Error && err.message ? err.message : t.errorBanner);
    }
  };

  if (submittedRecord) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#C49A35] bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#082840] text-[#C49A35]">
            <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-block border border-[#C49A35]/50 bg-[#C49A35]/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#082840]">
              {isAr ? 'تم استلام طلب التسعير' : 'Quotation Request Received'}
            </span>
            <h2 className="mt-2 text-xl font-bold text-[#082840] sm:text-2xl">
              {t.successTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#485563]">{t.successBody}</p>

            <dl className="mt-5 grid grid-cols-1 gap-3 border border-[#DCE2E8] bg-[#F4F5F6] p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-[#485563]">{t.referenceLabel}</dt>
                <dd className="mt-0.5 font-mono text-sm font-bold text-[#082840]">
                  {submittedRecord.referenceCode}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#485563]">{t.fields.projectLocation}</dt>
                <dd className="mt-0.5 font-bold text-[#082840]">
                  {submittedRecord.projectLocation}
                </dd>
              </div>
              {(submittedRecord.attachments ?? submittedRecord.attachmentNames)?.length ? (
                <div className="sm:col-span-2">
                  <dt className="font-semibold text-[#485563]">
                    {isAr ? 'المرفقات المرفوعة' : 'Uploaded Attachments'}
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-2">
                    {(submittedRecord.attachments ?? submittedRecord.attachmentNames ?? []).map(
                      (att, idx) => (
                        <span
                          key={`${att.name}-${idx}`}
                          className="border border-[#DCE2E8] bg-white px-2 py-0.5 text-[11px] font-medium text-[#082840]"
                        >
                          {att.name} ({att.category ?? 'document'})
                        </span>
                      )
                    )}
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="inline-flex items-center justify-center bg-[#082840] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#061B2C]"
              >
                {t.submitAnother}
              </button>
              <a
                href={state.siteSettings.whatsappUrl || COMPANY_FACTS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#082840] px-5 py-2.5 text-sm font-semibold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={BRAND_ASSETS.whatsappLogo}
                  alt="WhatsApp"
                  className="h-4 w-4 shrink-0 rounded-full object-cover"
                />
                <span>{dict.common.whatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    'mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-[#DCE2E8] bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="mb-6 border-b border-[#DCE2E8] pb-5">
        <div className="flex items-center gap-2.5">
          <FileCheck2 aria-hidden="true" className="h-5 w-5 text-[#C49A35]" />
          <h2 className="text-xl font-bold text-[#082840] sm:text-2xl">{t.title}</h2>
        </div>
        <p className="mt-1.5 text-sm text-[#485563]">{t.subtitle}</p>
      </div>

      {submitError || Object.keys(errors).length > 0 ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError || t.errorBanner}</span>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Customer / Company Name */}
        <div>
          <label htmlFor="qt-clientName" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.companyOrClient} <span className="text-red-600">*</span>
          </label>
          <input
            id="qt-clientName"
            type="text"
            placeholder={t.fields.companyOrClientPlaceholder}
            aria-invalid={Boolean(errors.clientName)}
            className={inputClass}
            {...register('clientName')}
          />
          {errors.clientName ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.clientName.message}</p>
          ) : null}
        </div>

        {/* Contact Person */}
        <div>
          <label htmlFor="qt-contactPerson" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.contactPerson} <span className="text-red-600">*</span>
          </label>
          <input
            id="qt-contactPerson"
            type="text"
            autoComplete="name"
            placeholder={t.fields.contactPersonPlaceholder}
            aria-invalid={Boolean(errors.contactPerson)}
            className={inputClass}
            {...register('contactPerson')}
          />
          {errors.contactPerson ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.contactPerson.message}</p>
          ) : null}
        </div>

        {/* Mobile Number */}
        <div>
          <label htmlFor="qt-phone" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.phone} <span className="text-red-600">*</span>
          </label>
          <input
            id="qt-phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            placeholder={t.fields.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputClass} text-start`}
            {...register('phone')}
          />
          {errors.phone ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.phone.message}</p>
          ) : null}
        </div>

        {/* WhatsApp Number */}
        <div>
          <label htmlFor="qt-whatsapp" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.whatsapp}{' '}
            <span className="font-normal text-[#485563]">({dict.common.optional})</span>
          </label>
          <input
            id="qt-whatsapp"
            type="tel"
            dir="ltr"
            placeholder={t.fields.whatsappPlaceholder}
            aria-invalid={Boolean(errors.whatsapp)}
            className={`${inputClass} text-start`}
            {...register('whatsapp')}
          />
          {errors.whatsapp ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.whatsapp.message}</p>
          ) : null}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="qt-email" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.email} <span className="text-red-600">*</span>
          </label>
          <input
            id="qt-email"
            type="email"
            autoComplete="email"
            placeholder={t.fields.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
            {...register('email')}
          />
          {errors.email ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.email.message}</p>
          ) : null}
        </div>

        {/* Project Location */}
        <div>
          <label htmlFor="qt-projectLocation" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.projectLocation} <span className="text-red-600">*</span>
          </label>
          <input
            id="qt-projectLocation"
            type="text"
            placeholder={t.fields.projectLocationPlaceholder}
            aria-invalid={Boolean(errors.projectLocation)}
            className={inputClass}
            {...register('projectLocation')}
          />
          {errors.projectLocation ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.projectLocation.message}</p>
          ) : null}
        </div>

        {/* Required Services Multi-Select */}
        <div className="sm:col-span-2">
          <fieldset>
            <legend className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
              {t.fields.serviceIds} <span className="text-red-600">*</span>
            </legend>
            <p className="mt-1 text-xs text-[#485563]">{t.fields.serviceHint}</p>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {publishedServices.map((service) => {
                const checked = selectedServiceIds.includes(service.id);
                const title = getLocalizedText(service.title, locale);
                return (
                  <label
                    key={service.id}
                    className={`flex cursor-pointer items-center gap-2.5 border px-3.5 py-2.5 text-sm transition-colors ${
                      checked
                        ? 'border-[#082840] bg-[#082840]/5 font-semibold text-[#082840]'
                        : 'border-[#DCE2E8] bg-[#F4F5F6]/50 text-[#485563] hover:border-[#082840]/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(service.id)}
                      className="h-4 w-4 shrink-0 accent-[#082840]"
                    />
                    <span className="truncate">{title}</span>
                  </label>
                );
              })}
            </div>
            {errors.serviceIds ? (
              <p className="mt-1.5 text-xs font-medium text-red-700">
                {errors.serviceIds.message}
              </p>
            ) : null}
          </fieldset>
        </div>

        {/* Industry Sector */}
        <div>
          <label htmlFor="qt-industrySector" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.industrySector}
          </label>
          <select id="qt-industrySector" className={inputClass} {...register('industrySector')}>
            <option value="">{t.fields.industrySectorPlaceholder}</option>
            {state.industries.map((ind) => (
              <option key={ind.id} value={ind.slug}>
                {getLocalizedText(ind.title, locale)}
              </option>
            ))}
          </select>
        </div>

        {/* Approximate Area / Size */}
        <div>
          <label htmlFor="qt-estimatedAreaSqm" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.estimatedAreaSqm}
          </label>
          <input
            id="qt-estimatedAreaSqm"
            type="text"
            placeholder={t.fields.estimatedAreaSqmPlaceholder}
            className={inputClass}
            {...register('estimatedAreaSqm')}
          />
        </div>

        {/* Expected Starting Date */}
        <div>
          <label htmlFor="qt-expectedStartDate" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.expectedStartDate}
          </label>
          <input
            id="qt-expectedStartDate"
            type="date"
            className={inputClass}
            {...register('expectedStartDate')}
          />
        </div>

        {/* Budget Range */}
        <div>
          <label htmlFor="qt-budgetRange" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.budgetRange}
          </label>
          <select id="qt-budgetRange" className={inputClass} {...register('budgetRange')}>
            <option value="">{t.fields.budgetRangePlaceholder}</option>
            {t.budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Project Description */}
        <div className="sm:col-span-2">
          <label htmlFor="qt-scopeDetails" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.scopeDetails} <span className="text-red-600">*</span>
          </label>
          <textarea
            id="qt-scopeDetails"
            rows={5}
            placeholder={t.fields.scopeDetailsPlaceholder}
            aria-invalid={Boolean(errors.scopeDetails)}
            className={inputClass}
            {...register('scopeDetails')}
          />
          {errors.scopeDetails ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.scopeDetails.message}</p>
          ) : null}
        </div>

        {/* Multi-file Drag-and-Drop Attachments */}
        <div className="sm:col-span-2">
          <p className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.attachments}
          </p>
          <FileUploader
            locale={locale}
            mode="multiple"
            maxFiles={QUOTATION_MAX_FILES}
            accept={QUOTATION_ACCEPTED_EXTENSIONS.join(',')}
            files={attachments}
            onFilesChange={setAttachments}
            validateFile={(file) => validateQuotationFile(file, locale)}
            title={t.attachmentDropzoneTitle}
            hint={t.attachmentDropzoneHint}
            removeLabel={t.removeFile}
            disabled={isSubmitting}
            getCategoryLabel={(file) => {
              const cat = detectAttachmentCategory(file);
              return { key: cat, label: t.attachmentCategories[cat] };
            }}
          />
        </div>

        {/* Privacy Consent */}
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 border border-[#DCE2E8] bg-[#F4F5F6]/60 p-3.5 text-sm text-[#082840]">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#082840]"
              aria-invalid={Boolean(errors.consent)}
              {...register('consent')}
            />
            <span className="text-xs leading-relaxed text-[#485563]">{t.fields.consent}</span>
          </label>
          {errors.consent ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.consent.message}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE2E8] pt-6">
        <p className="max-w-md text-xs text-[#485563]">{uploadStatus || dict.common.demoBanner}</p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 bg-[#C49A35] px-7 py-3.5 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send aria-hidden="true" className="h-4 w-4" />
          <span>{isSubmitting ? uploadStatus || t.submittingButton : t.submitButton}</span>
        </button>
      </div>
    </form>
  );
}
