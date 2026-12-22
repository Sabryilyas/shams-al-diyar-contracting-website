'use client';

import React from 'react';
import {
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { PageHero } from '@/components/shared/PageHero';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS, COMPANY_FACTS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface ContactViewProps {
  locale: Locale;
}

export function ContactView({ locale }: ContactViewProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const d = dict.contact.details;

  const settings = state.siteSettings;
  const phone = settings.phone || COMPANY_FACTS.phoneDisplay;
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, '')}`;
  const whatsappUrl = settings.whatsappUrl || COMPANY_FACTS.whatsappUrl;
  const email = settings.email || COMPANY_FACTS.email;

  const addressDisplay = getLocalizedText(
    settings.address,
    locale,
    locale === 'ar' ? COMPANY_FACTS.addressAr : COMPANY_FACTS.addressEn
  );
  // Google Maps query strictly uses the official supplied English/Doha address string — never invented GPS coordinates
  const mapAddressQuery = settings.address?.en?.trim() || COMPANY_FACTS.addressEn;
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    mapAddressQuery
  )}`;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    mapAddressQuery
  )}&output=embed`;

  const workingHoursText = settings.workingHours
    ? getLocalizedText(settings.workingHours, locale).trim()
    : '';

  const socialEntries = [
    { key: 'linkedin', label: 'LinkedIn', url: settings.socialLinks?.linkedin?.trim() },
    { key: 'instagram', label: 'Instagram', url: settings.socialLinks?.instagram?.trim() },
    { key: 'facebook', label: 'Facebook', url: settings.socialLinks?.facebook?.trim() },
    { key: 'x', label: 'X', url: settings.socialLinks?.x?.trim() },
  ].filter((item): item is { key: string; label: string; url: string } => Boolean(item.url));

  return (
    <div>
      <PageHero
        locale={locale}
        eyebrow={dict.contact.hero.eyebrow}
        title={dict.contact.hero.title}
        subtitle={dict.contact.hero.subtitle}
        backgroundImage={BRAND_ASSETS.heroDohaSkyline}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.breadcrumbs.contact },
        ]}
      />

      <section className="bg-[#F4F5F6] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Official Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[#DCE2E8] bg-white p-6 shadow-xs sm:p-8">
                <div className="h-1 w-12 bg-[#C49A35]" />
                <h2 className="mt-4 text-xl font-bold text-[#082840] sm:text-2xl">{d.title}</h2>
                <p className="mt-1.5 text-sm text-[#485563]">{d.subtitle}</p>

                <div className="mt-6 space-y-5">
                  {/* Office Address */}
                  <div className="flex items-start gap-3.5 border-b border-[#DCE2E8] pb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#082840] text-[#C49A35]">
                      <MapPin aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                        {d.addressLabel}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#485563]">
                        {addressDisplay}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5 border-b border-[#DCE2E8] pb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#082840] text-[#C49A35]">
                      <Phone aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                        {d.phoneLabel}
                      </p>
                      <a
                        href={phoneHref}
                        dir="ltr"
                        className="mt-1 inline-block text-sm font-bold text-[#082840] hover:text-[#C49A35]"
                      >
                        {phone}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3.5 border-b border-[#DCE2E8] pb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#082840] p-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={BRAND_ASSETS.whatsappLogo}
                        alt="WhatsApp"
                        className="h-6 w-6 rounded-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                        {d.whatsappLabel}
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#082840] hover:text-[#C49A35]"
                      >
                        <span>{phone}</span>
                        <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5 border-b border-[#DCE2E8] pb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#082840] text-[#C49A35]">
                      <Mail aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                        {d.emailLabel}
                      </p>
                      <a
                        href={`mailto:${email}`}
                        className="mt-1 block truncate text-sm font-bold text-[#082840] hover:text-[#C49A35]"
                      >
                        {email}
                      </a>
                    </div>
                  </div>

                  {/* Working Hours (from siteSettings or pending confirmation) */}
                  <div className="flex items-start gap-3.5 border-b border-[#DCE2E8] pb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#F4F5F6] text-[#082840]">
                      <Clock aria-hidden="true" className="h-5 w-5 text-[#C49A35]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                        {d.hoursLabel}
                      </p>
                      <p
                        className={`mt-1 text-sm ${
                          workingHoursText
                            ? 'font-medium text-[#082840]'
                            : 'italic text-[#485563]'
                        }`}
                      >
                        {workingHoursText || d.hoursPending}
                      </p>
                    </div>
                  </div>

                  {/* Social Media Channels (from siteSettings or pending confirmation) */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#F4F5F6] text-[#082840]">
                      <Globe aria-hidden="true" className="h-5 w-5 text-[#C49A35]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#082840]">
                        {d.socialLabel}
                      </p>
                      {socialEntries.length > 0 ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {socialEntries.map((item) => (
                            <a
                              key={item.key}
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border border-[#DCE2E8] bg-[#F4F5F6] px-3 py-1 text-xs font-bold text-[#082840] transition-colors hover:border-[#082840] hover:bg-[#082840] hover:text-white"
                            >
                              <span>{item.label}</span>
                              <ExternalLink aria-hidden="true" className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-1 text-sm italic text-[#485563]">{d.socialPending}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps Search Integration / Embed (address query ONLY) */}
              <div className="border border-[#DCE2E8] bg-white p-4 shadow-xs sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#082840]">{d.mapTitle}</h3>
                  <a
                    href={mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#082840] underline decoration-[#C49A35] underline-offset-4 hover:text-[#C49A35]"
                  >
                    <span>{d.openInMaps}</span>
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div className="overflow-hidden border border-[#DCE2E8] bg-[#F4F5F6]">
                  <iframe
                    title={d.mapTitle}
                    src={mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-64 w-full border-0"
                  />
                </div>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm locale={locale} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
