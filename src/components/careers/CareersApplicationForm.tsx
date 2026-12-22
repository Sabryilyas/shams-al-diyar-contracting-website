'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Lock, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { FileUploader } from '@/components/shared/FileUploader';
import { CAREER_ROLE_CATEGORIES } from '@/data/corporate-content';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import { uploadFileToServer } from '@/lib/upload-client';
import type { AttachmentMeta, JobApplicationRecord, Locale } from '@/types';
import {
  CV_ACCEPTED_EXTENSIONS,
  createCareerApplicationSchema,
  validateCvFile,
  type CareerApplicationFormValues,
} from '@/validation/forms';

export interface CareersApplicationFormProps {
  locale: Locale;
  selectedVacancyId?: string;
  selectedVacancyTitle?: string;
  selectedDepartment?: string;
  selectionTick?: number;
}

export function CareersApplicationForm({
  locale,
  selectedVacancyId,
  selectedVacancyTitle,
  selectedDepartment,
  selectionTick = 0,
}: CareersApplicationFormProps) {
  const dict = getDictionary(locale);
  const t = dict.careers.form;
  const { submitJobApplication } = useDemoStore();

  const schema = useMemo(() => createCareerApplicationSchema(locale), [locale]);
  const [cvFiles, setCvFiles] = useState<File[]>([]);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<JobApplicationRecord | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareerApplicationFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      vacancyId: selectedVacancyId ?? '',
      vacancyTitle: selectedVacancyTitle ?? '',
      applicantName: '',
      email: '',
      phone: '',
      whatsapp: '',
      department: selectedDepartment ?? '',
      nationality: '',
      yearsExperience: 0,
      currentLocation: '',
      qualifications: '',
      coverNote: '',
      consent: false,
    },
  });

  useEffect(() => {
    if (selectionTick === 0) return;
    setValue('vacancyId', selectedVacancyId ?? '', { shouldValidate: false });
    if (selectedVacancyTitle) {
      setValue('vacancyTitle', selectedVacancyTitle, { shouldValidate: true });
    }
    if (selectedDepartment) {
      setValue('department', selectedDepartment, { shouldValidate: false });
    }
  }, [selectionTick, selectedVacancyId, selectedVacancyTitle, selectedDepartment, setValue]);

  const onSubmit = async (values: CareerApplicationFormValues) => {
    setSubmitError(null);
    setUploadStatus(null);
    try {
      const cv = cvFiles[0];
      let uploadedCv: AttachmentMeta | undefined;

      if (cv) {
        const validation = validateCvFile(cv, locale);
        if (!validation.valid) {
          setSubmitError(validation.error ?? dict.validation.cvInvalidType);
          return;
        }
        setUploadStatus(
          locale === 'ar' ? 'جارٍ رفع السيرة الذاتية...' : 'Uploading CV document...'
        );
        uploadedCv = await uploadFileToServer(cv, 'cv');
        setUploadStatus(null);
      }

      const record = await submitJobApplication({
        vacancyId: values.vacancyId || undefined,
        vacancyTitle: values.vacancyTitle,
        applicantName: values.applicantName,
        email: values.email,
        phone: values.phone,
        whatsapp: values.whatsapp || undefined,
        department: values.department || undefined,
        nationality: values.nationality || undefined,
        yearsExperience: values.yearsExperience,
        currentLocation: values.currentLocation,
        qualifications: values.qualifications || undefined,
        coverNote: values.coverNote || undefined,
        cvAttachmentId: uploadedCv?.id,
        cvFileName: uploadedCv?.name ?? cv?.name,
        cvFileSizeBytes: uploadedCv?.sizeBytes ?? cv?.size,
        cvMimeType: uploadedCv?.mimeType ?? (cv?.type || undefined),
        consent: values.consent,
      });

      setSubmittedRecord(record);
      setCvFiles([]);
      reset({
        vacancyId: '',
        vacancyTitle: '',
        applicantName: '',
        email: '',
        phone: '',
        whatsapp: '',
        department: '',
        nationality: '',
        yearsExperience: 0,
        currentLocation: '',
        qualifications: '',
        coverNote: '',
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
          <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#082840] text-[#C49A35]">
            <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-block border border-[#C49A35]/50 bg-[#C49A35]/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#082840]">
              {locale === 'ar' ? 'تم الاستلام في النظام' : 'Application Received'}
            </span>
            <h3 className="mt-2 text-xl font-bold text-[#082840]">{t.successTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#485563]">{t.successBody}</p>

            <dl className="mt-5 grid grid-cols-1 gap-3 border border-[#DCE2E8] bg-[#F4F5F6] p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-[#485563]">
                  {locale === 'ar' ? 'الوظيفة المطلوبة' : 'Position'}
                </dt>
                <dd className="mt-0.5 font-bold text-[#082840]">{submittedRecord.vacancyTitle}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#485563]">
                  {locale === 'ar' ? 'الرقم المرجعي للطلب' : 'Application Reference ID'}
                </dt>
                <dd className="mt-0.5 font-mono font-bold text-[#082840]">{submittedRecord.id}</dd>
              </div>
              {submittedRecord.cvFileName ? (
                <div className="sm:col-span-2">
                  <dt className="font-semibold text-[#485563]">
                    {locale === 'ar' ? 'ملف السيرة الذاتية المرفق' : 'Uploaded CV Document'}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#082840]">
                    {submittedRecord.cvFileName}
                  </dd>
                </div>
              ) : null}
            </dl>

            <button
              type="button"
              onClick={() => setSubmittedRecord(null)}
              className="mt-6 inline-flex items-center justify-center bg-[#082840] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#061B2C]"
            >
              {t.submitAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const departmentOptions = Array.from(
    new Set(CAREER_ROLE_CATEGORIES.map((item) => getLocalizedText(item.department, locale)))
  );

  const inputClass =
    'mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-[#DCE2E8] bg-white p-6 shadow-xs sm:p-8"
    >
      {/* Recruitment Privacy Notice */}
      <div className="mb-7 flex items-start gap-3 border-s-4 border-[#C49A35] bg-[#F4F5F6] p-4">
        <Lock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#082840]" />
        <div>
          <h3 className="text-sm font-bold text-[#082840]">{t.privacyTitle}</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#485563]">{t.privacyText}</p>
        </div>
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

      <input type="hidden" {...register('vacancyId')} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label htmlFor="career-applicantName" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.applicantName} <span className="text-red-600">*</span>
          </label>
          <input
            id="career-applicantName"
            type="text"
            autoComplete="name"
            placeholder={t.fields.applicantNamePlaceholder}
            aria-invalid={Boolean(errors.applicantName)}
            className={inputClass}
            {...register('applicantName')}
          />
          {errors.applicantName ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.applicantName.message}</p>
          ) : null}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="career-email" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.email} <span className="text-red-600">*</span>
          </label>
          <input
            id="career-email"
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

        {/* Mobile Number */}
        <div>
          <label htmlFor="career-phone" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.phone} <span className="text-red-600">*</span>
          </label>
          <input
            id="career-phone"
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
          <label htmlFor="career-whatsapp" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.whatsapp}{' '}
            <span className="font-normal text-[#485563]">({dict.common.optional})</span>
          </label>
          <input
            id="career-whatsapp"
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

        {/* Position Applying For */}
        <div>
          <label htmlFor="career-vacancyTitle" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.vacancyTitle} <span className="text-red-600">*</span>
          </label>
          <input
            id="career-vacancyTitle"
            type="text"
            placeholder={t.fields.vacancyTitlePlaceholder}
            aria-invalid={Boolean(errors.vacancyTitle)}
            className={inputClass}
            {...register('vacancyTitle')}
          />
          {errors.vacancyTitle ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.vacancyTitle.message}</p>
          ) : null}
        </div>

        {/* Department */}
        <div>
          <label htmlFor="career-department" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.department}
          </label>
          <select id="career-department" className={inputClass} {...register('department')}>
            <option value="">{t.fields.departmentPlaceholder}</option>
            {departmentOptions.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        {/* Nationality (optional) */}
        <div>
          <label htmlFor="career-nationality" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.nationality}{' '}
            <span className="font-normal text-[#485563]">({dict.common.optional})</span>
          </label>
          <input
            id="career-nationality"
            type="text"
            placeholder={t.fields.nationalityPlaceholder}
            className={inputClass}
            {...register('nationality')}
          />
        </div>

        {/* Years of Experience */}
        <div>
          <label htmlFor="career-yearsExperience" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.yearsExperience} <span className="text-red-600">*</span>
          </label>
          <input
            id="career-yearsExperience"
            type="number"
            min={0}
            max={60}
            step={1}
            aria-invalid={Boolean(errors.yearsExperience)}
            className={`${inputClass} tabular-nums`}
            {...register('yearsExperience', { valueAsNumber: true })}
          />
          {errors.yearsExperience ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.yearsExperience.message}</p>
          ) : null}
        </div>

        {/* Current Location */}
        <div className="sm:col-span-2">
          <label htmlFor="career-currentLocation" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.currentLocation} <span className="text-red-600">*</span>
          </label>
          <input
            id="career-currentLocation"
            type="text"
            placeholder={t.fields.currentLocationPlaceholder}
            aria-invalid={Boolean(errors.currentLocation)}
            className={inputClass}
            {...register('currentLocation')}
          />
          {errors.currentLocation ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.currentLocation.message}</p>
          ) : null}
        </div>

        {/* Relevant Qualifications */}
        <div className="sm:col-span-2">
          <label htmlFor="career-qualifications" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.qualifications}
          </label>
          <input
            id="career-qualifications"
            type="text"
            placeholder={t.fields.qualificationsPlaceholder}
            className={inputClass}
            {...register('qualifications')}
          />
        </div>

        {/* Additional Message */}
        <div className="sm:col-span-2">
          <label htmlFor="career-coverNote" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.coverNote}
          </label>
          <textarea
            id="career-coverNote"
            rows={4}
            placeholder={t.fields.coverNotePlaceholder}
            className={inputClass}
            {...register('coverNote')}
          />
        </div>

        {/* Drag-and-Drop CV Upload */}
        <div className="sm:col-span-2">
          <p className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.cvFile}
          </p>
          <FileUploader
            locale={locale}
            mode="single"
            accept={CV_ACCEPTED_EXTENSIONS.join(',')}
            files={cvFiles}
            onFilesChange={setCvFiles}
            validateFile={(file) => validateCvFile(file, locale)}
            title={t.cvDropzoneTitle}
            hint={t.cvDropzoneHint}
            removeLabel={t.cvRemove}
            disabled={isSubmitting}
          />
        </div>

        {/* Consent Checkbox */}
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
        <p className="text-xs text-[#485563]">{uploadStatus || dict.common.demoBanner}</p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 bg-[#082840] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#061B2C] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send aria-hidden="true" className="h-4 w-4 text-[#C49A35]" />
          <span>{isSubmitting ? uploadStatus || t.submittingButton : t.submitButton}</span>
        </button>
      </div>
    </form>
  );
}
