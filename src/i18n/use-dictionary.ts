import { AR_DICTIONARY, DICTIONARIES, EN_DICTIONARY, type Dictionary } from '@/i18n/dictionaries';
import type { Locale, LocalizedStringList, LocalizedText } from '@/types';

export type { Dictionary };

export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'ar'] as const;

/**
 * Type guard validating whether a dynamic route segment is a supported locale.
 */
export function isValidLocale(lang: string): lang is Locale {
  return lang === 'en' || lang === 'ar';
}

/**
 * Returns the complete corporate dictionary for the requested locale.
 * Pure synchronous lookup — safe in both Next.js Server Components and Client Components.
 */
export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? EN_DICTIONARY;
}

/**
 * Helper to resolve a LocalizedText value for a given locale with English fallback.
 */
export function getLocalizedText(
  value: LocalizedText | undefined,
  locale: Locale,
  fallback = ''
): string {
  if (!value) return fallback;
  return locale === 'ar' ? value.ar || value.en || fallback : value.en || value.ar || fallback;
}

/**
 * Helper to resolve a LocalizedStringList for a given locale with English fallback.
 */
export function getLocalizedList(
  value: LocalizedStringList | undefined,
  locale: Locale
): string[] {
  if (!value) return [];
  return locale === 'ar'
    ? value.ar.length > 0
      ? value.ar
      : value.en
    : value.en.length > 0
      ? value.en
      : value.ar;
}

export { AR_DICTIONARY, EN_DICTIONARY };
