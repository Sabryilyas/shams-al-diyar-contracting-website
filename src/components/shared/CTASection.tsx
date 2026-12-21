import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/types';

export interface CTAAction {
  label: string;
  href: string;
}

export interface CTASectionProps {
  locale?: Locale;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryAction: CTAAction;
  secondaryAction?: CTAAction;
  variant?: 'navy' | 'surface';
  className?: string;
}

export function CTASection({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  variant = 'navy',
  className = '',
}: CTASectionProps) {
  const isNavy = variant === 'navy';
  const isExternal = (href: string) =>
    href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:');

  return (
    <section
      aria-label={title}
      className={`relative overflow-hidden ${
        isNavy
          ? 'bg-[#082840] text-white'
          : 'border-y border-[#DCE2E8] bg-[#F4F5F6] text-[#082840]'
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div
          className={`flex flex-col gap-8 border-s-4 border-[#C49A35] ps-6 lg:flex-row lg:items-center lg:justify-between ${
            isNavy ? 'bg-[#061B2C]/60 p-6 sm:p-10' : 'bg-white p-6 shadow-xs sm:p-10'
          }`}
        >
          <div className="max-w-2xl">
            {eyebrow ? (
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
                {eyebrow}
              </p>
            ) : null}
            <h2
              className={`text-2xl font-bold leading-tight sm:text-3xl ${
                isNavy ? 'text-white' : 'text-[#082840]'
              }`}
            >
              {title}
            </h2>
            {subtitle ? (
              <p
                className={`mt-3 text-base leading-relaxed ${
                  isNavy ? 'text-slate-200' : 'text-[#485563]'
                }`}
              >
                {subtitle}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
            {isExternal(primaryAction.href) ? (
              <a
                href={primaryAction.href}
                target={primaryAction.href.startsWith('http') ? '_blank' : undefined}
                rel={primaryAction.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center justify-center gap-2 bg-[#C49A35] px-6 py-3.5 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]"
              >
                <span>{primaryAction.label}</span>
                <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
              </a>
            ) : (
              <Link
                href={primaryAction.href}
                className="inline-flex items-center justify-center gap-2 bg-[#C49A35] px-6 py-3.5 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]"
              >
                <span>{primaryAction.label}</span>
                <ArrowRight aria-hidden="true" className="rtl-flip h-4 w-4 shrink-0" />
              </Link>
            )}

            {secondaryAction ? (
              isExternal(secondaryAction.href) ? (
                <a
                  href={secondaryAction.href}
                  target={secondaryAction.href.startsWith('http') ? '_blank' : undefined}
                  rel={secondaryAction.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`inline-flex items-center justify-center gap-2 border px-6 py-3.5 text-sm font-semibold transition-colors ${
                    isNavy
                      ? 'border-white/30 text-white hover:border-[#C49A35] hover:text-[#C49A35]'
                      : 'border-[#082840] text-[#082840] hover:bg-[#082840] hover:text-white'
                  }`}
                >
                  {secondaryAction.label}
                </a>
              ) : (
                <Link
                  href={secondaryAction.href}
                  className={`inline-flex items-center justify-center gap-2 border px-6 py-3.5 text-sm font-semibold transition-colors ${
                    isNavy
                      ? 'border-white/30 text-white hover:border-[#C49A35] hover:text-[#C49A35]'
                      : 'border-[#082840] text-[#082840] hover:bg-[#082840] hover:text-white'
                  }`}
                >
                  {secondaryAction.label}
                </Link>
              )
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
