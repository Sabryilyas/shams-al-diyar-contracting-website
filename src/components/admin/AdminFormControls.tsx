'use client';

import React, { useId } from 'react';
import { AlertCircle, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { VERIFIED_IMAGE_PRESETS } from '@/components/admin/admin-types';

export function ModuleHeader({
  title,
  description,
  actions,
  badge,
}: {
  title: string;
  description: string;
  actions?: React.ReactNode;
  badge?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b border-[#DCE2E8] pb-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-[#082840]">{title}</h1>
          {badge}
        </div>
        <p className="max-w-3xl text-sm text-[#485563]">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2.5">{actions}</div> : null}
    </div>
  );
}

export type BadgeTone = 'navy' | 'gold' | 'green' | 'amber' | 'slate' | 'red';

const BADGE_STYLES: Record<BadgeTone, string> = {
  navy: 'bg-[#082840] text-white border-[#082840]',
  gold: 'bg-[#C49A35]/15 text-[#7A5C12] border-[#C49A35]/40',
  green: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  slate: 'bg-[#F4F5F6] text-[#485563] border-[#DCE2E8]',
  red: 'bg-rose-50 text-rose-800 border-rose-200',
};

export function StatusBadge({
  label,
  tone = 'slate',
}: {
  label: string;
  tone?: BadgeTone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-xs font-semibold tracking-wide ${BADGE_STYLES[tone]}`}
    >
      {label}
    </span>
  );
}

export function SaveToast({
  message,
  tone = 'success',
}: {
  message: string | null;
  tone?: 'success' | 'error';
}) {
  if (!message) return null;
  const isError = tone === 'error';
  return (
    <div
      role="status"
      aria-live="polite"
      className={`mb-5 flex items-center gap-2.5 rounded-sm border px-4 py-3 text-sm font-medium ${
        isError
          ? 'border-rose-200 bg-rose-50 text-rose-900'
          : 'border-emerald-200 bg-emerald-50 text-emerald-900'
      }`}
    >
      {isError ? (
        <AlertCircle className="h-4 w-4 shrink-0 text-rose-700" />
      ) : (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
      )}
      <span>{message}</span>
    </div>
  );
}

export function BilingualInputPair({
  label,
  enValue,
  arValue,
  onEnChange,
  onArChange,
  enPlaceholder,
  arPlaceholder,
  multiline = false,
  rows = 3,
  required = false,
  helperText,
}: {
  label: string;
  enValue: string;
  arValue: string;
  onEnChange: (value: string) => void;
  onArChange: (value: string) => void;
  enPlaceholder?: string;
  arPlaceholder?: string;
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  helperText?: string;
}) {
  const baseId = useId();
  const enId = `${baseId}-en`;
  const arId = `${baseId}-ar`;

  const inputClasses =
    'w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840] placeholder:text-[#485563]/60 focus:border-[#082840] focus:outline-none focus:ring-2 focus:ring-[#C49A35]/30';

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#082840]">
          {label}
          {required ? <span className="ml-1 text-rose-600">*</span> : null}
        </span>
        {helperText ? <span className="text-xs text-[#485563]">{helperText}</span> : null}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <label htmlFor={enId} className="mb-1 block text-xs font-medium text-[#485563]">
            English (LTR)
          </label>
          {multiline ? (
            <textarea
              id={enId}
              rows={rows}
              value={enValue}
              onChange={(e) => onEnChange(e.target.value)}
              placeholder={enPlaceholder}
              required={required}
              className={inputClasses}
            />
          ) : (
            <input
              id={enId}
              type="text"
              value={enValue}
              onChange={(e) => onEnChange(e.target.value)}
              placeholder={enPlaceholder}
              required={required}
              className={inputClasses}
            />
          )}
        </div>
        <div>
          <label htmlFor={arId} className="mb-1 block text-xs font-medium text-[#485563]">
            Arabic — العربية (RTL)
          </label>
          {multiline ? (
            <textarea
              id={arId}
              dir="rtl"
              rows={rows}
              value={arValue}
              onChange={(e) => onArChange(e.target.value)}
              placeholder={arPlaceholder}
              required={required}
              className={inputClasses}
            />
          ) : (
            <input
              id={arId}
              dir="rtl"
              type="text"
              value={arValue}
              onChange={(e) => onArChange(e.target.value)}
              placeholder={arPlaceholder}
              required={required}
              className={inputClasses}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function ImagePickerField({
  label,
  value,
  onChange,
  placeholder = '/images/services/building-construction.jpg',
  helperText,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helperText?: string;
}) {
  const inputId = useId();
  const presetId = useId();

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={inputId} className="text-xs font-semibold uppercase tracking-wider text-[#082840]">
          {label}
        </label>
        {helperText ? <span className="text-xs text-[#485563]">{helperText}</span> : null}
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-sm border border-[#DCE2E8] bg-white px-3 py-2 text-sm text-[#082840] placeholder:text-[#485563]/60 focus:border-[#082840] focus:outline-none focus:ring-2 focus:ring-[#C49A35]/30"
        />
        <select
          id={presetId}
          aria-label={`${label} verified asset preset`}
          value={VERIFIED_IMAGE_PRESETS.some((p) => p.path === value) ? value : ''}
          onChange={(e) => {
            if (e.target.value) onChange(e.target.value);
          }}
          className="w-full rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-3 py-2 text-sm text-[#082840] focus:border-[#082840] focus:outline-none focus:ring-2 focus:ring-[#C49A35]/30"
        >
          <option value="">Choose from verified /images/ assets...</option>
          {VERIFIED_IMAGE_PRESETS.map((preset) => (
            <option key={preset.path} value={preset.path}>
              {preset.label}
            </option>
          ))}
        </select>
      </div>
      {value ? (
        <div className="flex items-center gap-3 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] p-2">
          <div className="h-12 w-20 shrink-0 overflow-hidden rounded-sm border border-[#DCE2E8] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-mono text-xs text-[#082840]">{value}</p>
            <p className="text-[11px] text-[#485563]">Preview path</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-sm border border-dashed border-[#DCE2E8] bg-[#F4F5F6]/50 px-3 py-2 text-xs text-[#485563]">
          <ImageIcon className="h-4 w-4 text-[#C49A35]" />
          <span>No image selected</span>
        </div>
      )}
    </div>
  );
}

export function EmptyModuleState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-[#DCE2E8] bg-white px-6 py-12 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-sm bg-[#F4F5F6] text-[#082840]">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-[#082840]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#485563]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
