import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { IconByName } from '@/components/shared/IconByName';
import { getDictionary, getLocalizedList, getLocalizedText } from '@/i18n/use-dictionary';
import type { Locale, ServiceItem } from '@/types';

export interface ServiceCardProps {
  service: ServiceItem;
  locale: Locale;
  index?: number;
  showStatusBadge?: boolean;
  compact?: boolean;
}

export function ServiceCard({
  service,
  locale,
  index,
  showStatusBadge = false,
  compact = false,
}: ServiceCardProps) {
  const dict = getDictionary(locale);
  const title = getLocalizedText(service.title, locale);
  const category = getLocalizedText(service.category, locale);
  const shortDescription = getLocalizedText(service.shortDescription, locale);
  const deliverables = getLocalizedList(service.deliverables, locale).slice(0, compact ? 2 : 3);
  const formattedNumber =
    typeof index === 'number' ? String(index + 1).padStart(2, '0') : undefined;
  const isPending = service.status === 'pending_approval';

  return (
    <article className="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
        <Image
          src={service.image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061B2C]/75 via-[#061B2C]/15 to-transparent"
        />

        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 bg-[#061B2C]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            <IconByName name={service.iconName} className="h-3.5 w-3.5 text-[#C49A35]" />
            <span>{category}</span>
          </span>
          {formattedNumber ? (
            <span className="tabular-nums bg-[#C49A35] px-2 py-0.5 text-xs font-bold text-[#061B2C]">
              {formattedNumber}
            </span>
          ) : null}
        </div>

        {showStatusBadge && isPending ? (
          <div className="absolute start-3 top-3">
            <span className="inline-flex items-center border border-[#C49A35] bg-[#061B2C]/90 px-2 py-0.5 text-[11px] font-semibold text-[#F4D98C]">
              {dict.common.pendingApprovalBadge}
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold leading-snug text-[#082840] transition-colors group-hover:text-[#061B2C]">
          <Link
            href={`/${locale}/services/${service.slug}`}
            className="focus-visible:outline-none"
          >
            {title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#485563]">{shortDescription}</p>

        {deliverables.length > 0 ? (
          <ul className="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-4 text-xs text-[#485563]">
            {deliverables.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-5">
          <Link
            href={`/${locale}/services/${service.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#082840] transition-colors hover:text-[#C49A35]"
          >
            <span>{dict.services.overview.viewService}</span>
            <ArrowRight
              aria-hidden="true"
              className="rtl-flip h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
