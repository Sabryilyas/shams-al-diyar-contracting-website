'use client';

import React, { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, MessageSquare, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { getDictionary } from '@/i18n/use-dictionary';
import { useDemoStore } from '@/lib/demo-store';
import type { ContactEnquiryRecord, Locale } from '@/types';
import { createContactFormSchema, type ContactFormValues } from '@/validation/forms';

export interface ContactFormProps {
  locale: Locale;
}

export function ContactForm({ locale }: ContactFormProps) {
  const dict = getDictionary(locale);
  const t = dict.contact.form;
  const { submitContactEnquiry } = useDemoStore();
  const isAr = locale === 'ar';

  const schema = useMemo(() => createContactFormSchema(locale), [locale]);
  const [submittedRecord, setSubmittedRecord] = useState<ContactEnquiryRecord | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      preferredChannel: 'phone',
      subject: '',
      message: '',
      consent: false,
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitError(null);
    try {
      const record = await submitContactEnquiry({
        name: values.name,
        email: values.email,
        phone: values.phone || undefined,
        preferredChannel: values.preferredChannel,
        subject: values.subject,
        message: values.message,
        consent: values.consent,
      });

      setSubmittedRecord(record);
      reset({
        name: '',
        email: '',
        phone: '',
        preferredChannel: 'phone',
        subject: '',
        message: '',
        consent: false,
      });
    } catch (err) {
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
              {isAr ? 'تم استلام الاستفسار' : 'Enquiry Received'}
            </span>
            <h2 className="mt-2 text-xl font-bold text-[#082840]">{t.successTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#485563]">{t.successBody}</p>

            <dl className="mt-4 grid grid-cols-1 gap-3 border border-[#DCE2E8] bg-[#F4F5F6] p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-[#485563]">{t.fields.subject}</dt>
                <dd className="mt-0.5 font-bold text-[#082840]">{submittedRecord.subject}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#485563]">
                  {isAr ? 'الرقم المرجعي للاستفسار' : 'Enquiry Reference ID'}
                </dt>
                <dd className="mt-0.5 font-mono font-bold text-[#082840]">{submittedRecord.id}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setSubmittedRecord(null)}
              className="mt-6 inline-flex items-center justify-center bg-[#082840] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#061B2C]"
            >
              {t.sendAnother}
            </button>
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
          <MessageSquare aria-hidden="true" className="h-5 w-5 text-[#C49A35]" />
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
        {/* Name */}
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.name} <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder={t.fields.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
            {...register('name')}
          />
          {errors.name ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.name.message}</p>
          ) : null}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.email} <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-email"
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

        {/* Phone (optional) */}
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.phone}{' '}
            <span className="font-normal text-[#485563]">({dict.common.optional})</span>
          </label>
          <input
            id="contact-phone"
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

        {/* Preferred Channel */}
        <div>
          <label htmlFor="contact-preferredChannel" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.preferredChannel}
          </label>
          <select
            id="contact-preferredChannel"
            className={inputClass}
            {...register('preferredChannel')}
          >
            <option value="phone">{t.channels.phone}</option>
            <option value="whatsapp">{t.channels.whatsapp}</option>
            <option value="email">{t.channels.email}</option>
          </select>
        </div>

        {/* Subject */}
        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.subject} <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            placeholder={t.fields.subjectPlaceholder}
            aria-invalid={Boolean(errors.subject)}
            className={inputClass}
            {...register('subject')}
          />
          {errors.subject ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.subject.message}</p>
          ) : null}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-[#082840]">
            {t.fields.message} <span className="text-red-600">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            placeholder={t.fields.messagePlaceholder}
            aria-invalid={Boolean(errors.message)}
            className={inputClass}
            {...register('message')}
          />
          {errors.message ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.message.message}</p>
          ) : null}
        </div>

        {/* Consent */}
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
        <p className="max-w-md text-xs text-[#485563]">{dict.common.demoBanner}</p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 bg-[#082840] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#061B2C] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send aria-hidden="true" className="h-4 w-4 text-[#C49A35]" />
          <span>{isSubmitting ? t.submittingButton : t.submitButton}</span>
        </button>
      </div>
    </form>
  );
}
