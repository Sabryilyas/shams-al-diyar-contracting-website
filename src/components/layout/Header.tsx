'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Mail, MapPin, Menu, Phone } from 'lucide-react';
import { LanguageSelector } from '@/components/layout/LanguageSelector';
import { MobileNav, type MobileNavItem } from '@/components/layout/MobileNav';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const dict = getDictionary(locale);
  const { state } = useDemoStore();

  const companyName = getLocalizedText(state.siteSettings.companyName, locale);
  const slogan = getLocalizedText(state.siteSettings.slogan, locale);
  const cityCountry = getLocalizedText(state.siteSettings.cityCountry, locale);
  const phoneHref = `tel:${state.siteSettings.phone.replace(/\s+/g, '')}`;

  const isActiveRoute = (href: string, exact = false) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navItems: MobileNavItem[] = [
    {
      label: dict.nav.home,
      href: `/${locale}`,
      active: isActiveRoute(`/${locale}`, true),
    },
    {
      label: dict.nav.about,
      href: `/${locale}/about`,
      active: isActiveRoute(`/${locale}/about`),
    },
    {
      label: dict.nav.services,
      href: `/${locale}/services`,
      active: isActiveRoute(`/${locale}/services`),
    },
    {
      label: dict.nav.projects,
      href: `/${locale}/projects`,
      active: isActiveRoute(`/${locale}/projects`),
    },
    {
      label: dict.nav.qualitySafety,
      href: `/${locale}/quality-safety`,
      active: isActiveRoute(`/${locale}/quality-safety`),
    },
    {
      label: dict.nav.careers,
      href: `/${locale}/careers`,
      active: isActiveRoute(`/${locale}/careers`),
    },
    {
      label: dict.nav.contact,
      href: `/${locale}/contact`,
      active: isActiveRoute(`/${locale}/contact`),
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs">
      {/* Slim Top Contact Strip */}
      <div className="border-b border-white/10 bg-[#061B2C] text-[11px] text-slate-200 sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-1.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-x-4">
            <a
              href={phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#C49A35]"
            >
              <Phone aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span className="ltr-only-num tabular-nums whitespace-nowrap">
                {state.siteSettings.phone}
              </span>
            </a>

            <a
              href={`mailto:${state.siteSettings.email}`}
              className="hidden items-center gap-1.5 text-slate-300 transition-colors hover:text-[#C49A35] md:inline-flex"
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span className="truncate">{state.siteSettings.email}</span>
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href={state.siteSettings.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-semibold text-white transition-colors hover:border-[#25D366] hover:bg-white/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BRAND_ASSETS.whatsappLogo}
                alt="WhatsApp"
                className="h-3.5 w-3.5 shrink-0 rounded-full object-cover"
              />
              <span className="whitespace-nowrap">{dict.common.whatsapp}</span>
            </a>

            <span className="hidden items-center gap-1.5 border-s border-white/15 ps-3 text-slate-300 sm:inline-flex">
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span className="whitespace-nowrap">{cityCountry}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="border-b border-[#DCE2E8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-2.5 lg:px-8">
          {/* Authentic Brand Logo + Title */}
          <Link
            href={`/${locale}`}
            className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 lg:flex-initial focus-visible:outline-none"
          >
            <div className="relative h-10 w-12 shrink-0 overflow-hidden rounded-md border border-[#DCE2E8] bg-white p-0.5 shadow-2xs sm:h-11 sm:w-14">
              <Image
                src={BRAND_ASSETS.logo}
                alt={companyName}
                fill
                priority
                sizes="56px"
                className="object-contain"
              />
            </div>
            <div className="min-w-0">
              <span className="block truncate text-[13px] font-bold leading-tight text-[#082840] sm:text-[15px]">
                {companyName}
              </span>
              <span className="block truncate text-[9px] font-bold uppercase tracking-[0.14em] text-[#C49A35] sm:text-[10px]">
                {slogan}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
            className="hidden items-center gap-1 lg:flex xl:gap-1.5"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
                className={`relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-semibold transition-all xl:px-3 xl:text-sm ${
                  item.active
                    ? 'bg-[#F4F5F6]/90 text-[#082840] after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#C49A35]'
                    : 'text-[#485563] hover:bg-[#F4F5F6]/60 hover:text-[#082840]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls: Language + Quick WhatsApp (Mobile) + CTA + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageSelector locale={locale} />

            <a
              href={state.siteSettings.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${dict.common.whatsapp} (${state.siteSettings.phone})`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DCE2E8] bg-white shadow-2xs transition-all hover:border-[#25D366] hover:bg-[#F4F5F6] active:scale-95 lg:hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BRAND_ASSETS.whatsappLogo}
                alt="WhatsApp"
                className="h-7 w-7 rounded-full object-cover"
              />
            </a>

            <Link
              href={`/${locale}/request-quote`}
              className="hidden items-center gap-1.5 rounded-md border-b-2 border-[#C49A35] bg-[#082840] px-3.5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#061B2C] md:inline-flex xl:px-4 xl:text-sm"
            >
              <span className="whitespace-nowrap">{dict.nav.requestQuote}</span>
              <ArrowRight aria-hidden="true" className="rtl-flip h-3.5 w-3.5 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={dict.common.openMenu}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#DCE2E8] bg-white text-[#082840] shadow-2xs transition-colors hover:bg-[#F4F5F6] lg:hidden"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <MobileNav
        locale={locale}
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={navItems}
      />
    </header>
  );
}
