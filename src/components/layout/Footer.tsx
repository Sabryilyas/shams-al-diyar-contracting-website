'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const dict = getDictionary(locale);
  const { state, publishedServices } = useDemoStore();
  const { siteSettings } = state;

  const companyName = getLocalizedText(siteSettings.companyName, locale);
  const slogan = getLocalizedText(siteSettings.slogan, locale);
  const address = getLocalizedText(siteSettings.address, locale);
  const workingHours = siteSettings.workingHours
    ? getLocalizedText(siteSettings.workingHours, locale)
    : dict.common.toBeConfirmed;

  const phoneHref = `tel:${siteSettings.phone.replace(/\s+/g, '')}`;
  const coreServices = publishedServices.slice(0, 6);

  const socialEntries = [
    { key: 'linkedin', label: 'LinkedIn', href: siteSettings.socialLinks?.linkedin },
    { key: 'instagram', label: 'Instagram', href: siteSettings.socialLinks?.instagram },
    { key: 'facebook', label: 'Facebook', href: siteSettings.socialLinks?.facebook },
    { key: 'x', label: 'X', href: siteSettings.socialLinks?.x },
  ].filter((entry): entry is { key: string; label: string; href: string } =>
    Boolean(entry.href && entry.href.trim().length > 0)
  );

  return (
    <footer className="relative border-t-4 border-[#C49A35] bg-[#061B2C] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Heritage Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-20 shrink-0 border border-white/20 bg-white p-1">
                <Image
                  src={BRAND_ASSETS.logo}
                  alt={companyName}
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-base font-bold text-white">{companyName}</p>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C49A35]">
                  {slogan}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {dict.home.footer.tagline}
            </p>
            <p className="mt-3 border-s-2 border-[#C49A35] ps-3 text-xs leading-relaxed text-slate-300">
              {dict.home.footer.rootsSummary}
            </p>

            {socialEntries.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {socialEntries.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-white/20 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#C49A35] hover:text-[#C49A35]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
              {dict.home.footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={`/${locale}`} className="transition-colors hover:text-[#C49A35]">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="transition-colors hover:text-[#C49A35]">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/projects`} className="transition-colors hover:text-[#C49A35]">
                  {dict.nav.projects}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/industries`}
                  className="transition-colors hover:text-[#C49A35]"
                >
                  {dict.nav.industries}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/quality-safety`}
                  className="transition-colors hover:text-[#C49A35]"
                >
                  {dict.nav.qualitySafety}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/careers`} className="transition-colors hover:text-[#C49A35]">
                  {dict.nav.careers}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="transition-colors hover:text-[#C49A35]">
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
              {dict.home.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {coreServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/${locale}/services/${service.slug}`}
                    className="transition-colors hover:text-[#C49A35]"
                  >
                    {getLocalizedText(service.title, locale)}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href={`/${locale}/services`}
                  className="font-semibold text-[#C49A35] hover:underline"
                >
                  {dict.common.viewAll}
                </Link>
              </li>
            </ul>
          </div>

          {/* Doha Office & Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
              {dict.home.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" />
                <span>{address}</span>
              </li>
              <li>
                <a
                  href={phoneHref}
                  className="flex items-center gap-2.5 text-white transition-colors hover:text-[#C49A35]"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
                  <span className="ltr-only-num tabular-nums">{siteSettings.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteSettings.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white transition-colors hover:text-[#C49A35]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={BRAND_ASSETS.whatsappLogo}
                    alt="WhatsApp"
                    className="h-4 w-4 shrink-0 rounded-full object-cover"
                  />
                  <span>{dict.common.whatsapp}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteSettings.email}`}
                  className="flex items-center gap-2.5 break-all transition-colors hover:text-[#C49A35]"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
                  <span>{siteSettings.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-slate-300">
                <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" />
                <span>{workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Governance & Demo Notice */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-300">
              © {siteSettings.establishedQatarYear} {dict.home.footer.copyright}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
              <Link
                href={`/${locale}/legal/privacy`}
                className="transition-colors hover:text-[#C49A35]"
              >
                {dict.home.footer.privacyPolicy}
              </Link>
              <Link
                href={`/${locale}/legal/terms`}
                className="transition-colors hover:text-[#C49A35]"
              >
                {dict.home.footer.termsOfUse}
              </Link>
              <Link
                href="/admin-preview"
                className="font-semibold text-[#C49A35] transition-colors hover:underline"
              >
                {dict.home.footer.adminPreview}
              </Link>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 border border-white/10 bg-[#082840]/60 px-3.5 py-2.5 text-[11px] text-slate-300">
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
            <span>{dict.home.footer.demoNote}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
