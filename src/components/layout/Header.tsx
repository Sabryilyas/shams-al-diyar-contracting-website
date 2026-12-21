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
      <div className="border-b border-white/10 bg-[#061B2C] text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#C49A35]"
            >
              <Phone aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span className="ltr-only-num tabular-nums">{state.siteSettings.phone}</span>
            </a>

            <a
              href={`mailto:${state.siteSettings.email}`}
              className="hidden items-center gap-1.5 text-slate-300 transition-colors hover:text-[#C49A35] sm:inline-flex"
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span>{state.siteSettings.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3 text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
              <span>{cityCountry}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="border-b border-[#DCE2E8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Authentic Brand Logo + Title */}
          <Link
            href={`/${locale}`}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3 focus-visible:outline-none"
          >
            <div className="relative h-10 w-14 shrink-0 border border-[#DCE2E8] bg-white p-0.5 sm:h-11 sm:w-16">
              <Image
                src={BRAND_ASSETS.logo}
                alt={companyName}
                fill
                priority
                sizes="64px"
                className="object-contain"
              />
            </div>
            <div className="min-w-0">
              <span className="block truncate text-sm font-bold leading-tight text-[#082840] sm:text-base">
                {companyName}
              </span>
              <span className="block truncate text-[10px] font-bold uppercase tracking-[0.14em] text-[#C49A35]">
                {slogan}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
            className="hidden items-center gap-4 lg:flex xl:gap-6"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
                className={`relative whitespace-nowrap py-1.5 text-[13px] font-semibold transition-colors xl:text-sm ${
                  item.active
                    ? 'text-[#082840] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#C49A35]'
                    : 'text-[#485563] hover:text-[#082840]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls: Language + CTA + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <LanguageSelector locale={locale} />

            <Link
              href={`/${locale}/request-quote`}
              className="hidden items-center gap-1.5 border-b-2 border-[#C49A35] bg-[#082840] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#061B2C] sm:inline-flex xl:px-4 xl:py-2.5 xl:text-sm"
            >
              <span className="whitespace-nowrap">{dict.nav.requestQuote}</span>
              <ArrowRight aria-hidden="true" className="rtl-flip h-3.5 w-3.5 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={dict.common.openMenu}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center border border-[#DCE2E8] bg-white text-[#082840] transition-colors hover:bg-[#F4F5F6] lg:hidden"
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
