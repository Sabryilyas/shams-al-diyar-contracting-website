'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Mail, MessageCircle, Phone, X } from 'lucide-react';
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
  const companyName = getLocalizedText(state.siteSettings.companyName, locale);
  const phoneHref = `tel:${state.siteSettings.phone.replace(/\s+/g, '')}`;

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
        className="fixed inset-0 bg-[#061B2C]/70 backdrop-blur-[2px]"
      />

      <div className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#DCE2E8] px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative h-10 w-14 shrink-0 border border-[#DCE2E8] bg-white p-0.5">
              <Image
                src={BRAND_ASSETS.logo}
                alt={companyName}
                fill
                sizes="56px"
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
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DCE2E8] text-[#082840] transition-colors hover:bg-[#F4F5F6]"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Mobile Navigation" className="flex-1 px-5 py-5">
          <ul className="divide-y divide-[#F4F5F6]">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={item.active ? 'page' : undefined}
                  className={`flex items-center justify-between py-3.5 text-base font-semibold transition-colors ${
                    item.active
                      ? 'text-[#C49A35]'
                      : 'text-[#082840] hover:text-[#C49A35]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 text-[#C49A35]" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={`/${locale}/industries`}
                onClick={onClose}
                className="flex items-center justify-between py-3.5 text-base font-semibold text-[#082840] transition-colors hover:text-[#C49A35]"
              >
                <span>{dict.nav.industries}</span>
                <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 text-[#C49A35]" />
              </Link>
            </li>
          </ul>

          <div className="mt-6 space-y-3">
            <Link
              href={`/${locale}/request-quote`}
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]"
            >
              <span>{dict.nav.requestQuote}</span>
              <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4" />
            </Link>

            <LanguageSelector locale={locale} variant="mobile" onSwitch={onClose} />
          </div>
        </nav>

        <div className="border-t border-[#DCE2E8] bg-[#F4F5F6] px-5 py-5 text-xs text-[#485563]">
          <div className="space-y-2.5">
            <a
              href={phoneHref}
              className="flex items-center gap-2.5 font-semibold text-[#082840] hover:text-[#C49A35]"
            >
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
              <span className="ltr-only-num">{state.siteSettings.phone}</span>
            </a>
            <a
              href={state.siteSettings.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 font-semibold text-[#082840] hover:text-[#C49A35]"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
              <span>{dict.common.whatsapp}</span>
            </a>
            <a
              href={`mailto:${state.siteSettings.email}`}
              className="flex items-center gap-2.5 font-medium text-[#485563] hover:text-[#082840]"
            >
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C49A35]" />
              <span className="truncate">{state.siteSettings.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
