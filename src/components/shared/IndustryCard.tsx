import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { IconByName } from '@/components/shared/IconByName';
import { getDictionary, getLocalizedList, getLocalizedText } from '@/i18n/use-dictionary';
import type { IndustryItem, Locale } from '@/types';

export interface IndustryCardProps {
  industry: IndustryItem;
  locale: Locale;
  href?: string;
}

export function IndustryCard({ industry, locale, href }: IndustryCardProps) {
  const dict = getDictionary(locale);
  const title = getLocalizedText(industry.title, locale);
  const description = getLocalizedText(industry.description, locale);
  const highlights = getLocalizedList(industry.highlights, locale).slice(0, 3);
  const targetHref = href ?? `/${locale}/industries#${industry.slug}`;

  return (
    <article className="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
        <Image
          src={industry.image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-[#061B2C]/20 to-transparent"
        />
        <div className="absolute bottom-3 start-3 flex items-center gap-2 bg-[#061B2C]/90 px-2.5 py-1.5 text-white">
          <IconByName name={industry.iconName} className="h-4 w-4 text-[#C49A35]" />
          <span className="text-xs font-bold">{title}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-[#485563]">{description}</p>

        {highlights.length > 0 ? (
          <ul className="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-3.5 text-xs text-[#485563]">
            {highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-4">
          <Link
            href={targetHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]"
          >
            <span>{dict.common.learnMore}</span>
            <ArrowRight aria-hidden="true" className="rtl-flip h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
