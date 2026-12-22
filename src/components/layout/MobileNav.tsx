'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Mail, Phone, X } from 'lucide-react';
import { LanguageSelector } from '@/components/layout/LanguageSelector';
import { getDictionary, getLocalizedText } from '@/i18n/use-dictionary';
import { BRAND_ASSETS } from '@/lib/constants';
import { useDemoStore } from '@/lib/demo-store';
import type { Locale } from '@/types';

export interface MobileNavItem {
  label: string;
  href: string;
  active: boolean;
}

export interface MobileNavProps {
  locale: Locale;
  isOpen: boolean;
  onClose: () => void;
  navItems: MobileNavItem[];
}

export function MobileNav({ locale, isOpen, onClose, navItems }: MobileNavProps) {
  const dict = getDictionary(locale);
  const { state } = useDemoStore();
  const pathname = usePathname() || `/${locale}`;
  const companyName = getLocalizedText(state.siteSettings.companyName, locale);
  const phoneHref = `tel:${state.siteSettings.phone.replace(/\s+/g, '')}`;
  const industriesHref = `/${locale}/industries`;
  const industriesActive =
    pathname === industriesHref || pathname.startsWith(`${industriesHref}/`);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const allNavItems: MobileNavItem[] = [
    ...navItems,
    {
      label: dict.nav.industries,
      href: industriesHref,
      active: industriesActive,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={dict.common.openMenu}
      className="fixed inset-0 z-50 flex justify-end lg:hidden"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#061B2C]/75 backdrop-blur-xs transition-opacity"
      />

      <div className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto border-s-2 border-[#C49A35] bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#DCE2E8] bg-white px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative h-10 w-13 shrink-0 overflow-hidden rounded-md border border-[#DCE2E8] bg-white p-0.5">
              <Image
                src={BRAND_ASSETS.logo}
                alt={companyName}
                fill
                sizes="52px"
                className="object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#082840]">{companyName}</p>
              <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-[#C49A35]">
                {getLocalizedText(state.siteSettings.slogan, locale)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={dict.common.closeMenu}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#DCE2E8] text-[#082840] transition-colors hover:bg-[#F4F5F6]"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Mobile Navigation" className="flex-1 px-4 py-4">
          <ul className="space-y-1">
            {allNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={item.active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-[15px] font-semibold transition-colors ${
                    item.active
                      ? 'border-s-4 border-[#C49A35] bg-[#082840] text-white shadow-2xs'
                      : 'text-[#082840] hover:bg-[#F4F5F6]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className={`rtl-flip h-4 w-4 shrink-0 ${
                      item.active ? 'text-[#C49A35]' : 'text-[#485563]'
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2.5 border-t border-[#DCE2E8] pt-5">
            <Link
              href={`/${locale}/request-quote`}
              onClick={onClose}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#C49A35] px-5 py-3 text-sm font-bold text-[#061B2C] shadow-xs transition-colors hover:bg-[#d3aa47]"
            >
              <span>{dict.nav.requestQuote}</span>
              <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
            </Link>

            <LanguageSelector locale={locale} variant="mobile" onSwitch={onClose} />
          </div>
        </nav>

        {/* Quick Contact Action Cards */}
        <div className="border-t border-[#DCE2E8] bg-[#F4F5F6] px-4 py-4">
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={phoneHref}
              className="flex min-h-[56px] items-center gap-2.5 rounded-md border border-[#DCE2E8] bg-white p-3 shadow-2xs transition-colors hover:border-[#082840]"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#082840] text-[#C49A35]">
                <Phone aria-hidden="true" className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#485563]">
                  {dict.common.callNow}
                </span>
                <span className="ltr-only-num block truncate text-xs font-bold text-[#082840]">
                  {state.siteSettings.phone}
                </span>
              </div>
            </a>

            <a
              href={state.siteSettings.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[56px] items-center gap-2.5 rounded-md border border-[#DCE2E8] bg-white p-3 shadow-2xs transition-colors hover:border-[#25D366]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BRAND_ASSETS.whatsappLogo}
                alt="WhatsApp"
                className="h-8 w-8 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#485563]">
                  {dict.common.whatsapp}
                </span>
                <span className="block truncate text-xs font-bold text-[#082840]">
                  {locale === 'ar' ? 'محادثة فورية' : 'Quick Chat'}
                </span>
              </div>
            </a>
          </div>

          <a
            href={`mailto:${state.siteSettings.email}`}
            className="mt-2.5 flex min-h-[44px] items-center gap-2.5 rounded-md border border-[#DCE2E8] bg-white px-3 py-2.5 text-xs font-medium text-[#082840] shadow-2xs transition-colors hover:border-[#082840]"
          >
            <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
            <span className="truncate">{state.siteSettings.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
