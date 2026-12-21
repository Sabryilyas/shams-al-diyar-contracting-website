import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { Locale } from '@/types';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  locale: Locale;
  items: BreadcrumbItem[];
  theme?: 'light' | 'dark';
  className?: string;
}

export function Breadcrumbs({
  locale,
  items,
  theme = 'dark',
  className = '',
}: BreadcrumbsProps) {
  const isDark = theme === 'dark';

  return (
    <nav
      aria-label={locale === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}
      className={`text-xs font-medium sm:text-sm ${className}`}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 ? (
                <ChevronRight
                  aria-hidden="true"
                  className={`rtl-flip h-3.5 w-3.5 shrink-0 ${
                    isDark ? 'text-[#C49A35]' : 'text-[#485563]'
                  }`}
                />
              ) : null}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    isDark
                      ? 'text-slate-300 hover:text-[#C49A35]'
                      : 'text-[#485563] hover:text-[#082840]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={
                    isLast
                      ? isDark
                        ? 'font-semibold text-white'
                        : 'font-semibold text-[#082840]'
                      : isDark
                        ? 'text-slate-300'
                        : 'text-[#485563]'
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
