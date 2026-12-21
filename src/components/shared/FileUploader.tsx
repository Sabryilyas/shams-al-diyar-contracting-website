'use client';

import React, { useId, useRef, useState } from 'react';
import { FileText, Film, ImageIcon, PenTool, Trash2, UploadCloud } from 'lucide-react';
import { formatFileSize } from '@/validation/forms';
import type { Locale } from '@/types';

export interface FileUploaderProps {
  locale: Locale;
  mode?: 'single' | 'multiple';
  accept?: string;
  maxFiles?: number;
  files: File[];
  onFilesChange: (files: File[]) => void;
  validateFile?: (file: File) => { valid: boolean; error?: string };
  title: string;
  hint: string;
  removeLabel?: string;
  error?: string;
  getCategoryLabel?: (file: File) => { key: string; label: string };
  disabled?: boolean;
}

export function FileUploader({
  locale,
  mode = 'single',
  accept,
  maxFiles = 10,
  files,
  onFilesChange,
  validateFile,
  title,
  hint,
  removeLabel,
  error,
  getCategoryLabel,
  disabled = false,
}: FileUploaderProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const isAr = locale === 'ar';
  const effectiveError = error || localError;

  const processFiles = (incomingList: FileList | null) => {
    if (!incomingList || incomingList.length === 0 || disabled) return;
    const incoming = Array.from(incomingList);
    setLocalError(null);

    if (mode === 'single') {
      const candidate = incoming[0];
      if (validateFile) {
        const result = validateFile(candidate);
        if (!result.valid) {
          setLocalError(result.error ?? (isAr ? 'ملف غير صالح.' : 'Invalid file.'));
          return;
        }
      }
      onFilesChange([candidate]);
      return;
    }

    const errors: string[] = [];
    const nextFiles = [...files];

    for (const file of incoming) {
      if (nextFiles.length >= maxFiles) {
        errors.push(
          isAr
            ? `الحد الأقصى للملفات المسموح بها هو ${maxFiles}.`
            : `Maximum of ${maxFiles} files allowed.`
        );
        break;
      }

      if (validateFile) {
        const result = validateFile(file);
        if (!result.valid) {
          if (result.error) errors.push(result.error);
          continue;
        }
      }

      const duplicate = nextFiles.some(
        (existing) => existing.name === file.name && existing.size === file.size
      );
      if (!duplicate) {
        nextFiles.push(file);
      }
    }

    if (errors.length > 0) {
      setLocalError(errors.join(' '));
    }
    onFilesChange(nextFiles);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    processFiles(event.dataTransfer.files);
  };

  const handleRemove = (index: number) => {
    setLocalError(null);
    onFilesChange(files.filter((_, i) => i !== index));
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const renderCategoryIcon = (categoryKey?: string) => {
    if (categoryKey === 'photograph') {
      return <ImageIcon aria-hidden="true" className="h-4 w-4 text-[#C49A35]" />;
    }
    if (categoryKey === 'video') {
      return <Film aria-hidden="true" className="h-4 w-4 text-[#C49A35]" />;
    }
    if (categoryKey === 'drawing') {
      return <PenTool aria-hidden="true" className="h-4 w-4 text-[#C49A35]" />;
    }
    return <FileText aria-hidden="true" className="h-4 w-4 text-[#082840]" />;
  };

  return (
    <div className="space-y-3">
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        aria-labelledby={`${inputId}-title`}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center justify-center border-2 border-dashed px-4 py-7 text-center transition-colors ${
          disabled
            ? 'cursor-not-allowed border-[#DCE2E8] bg-[#F4F5F6] opacity-60'
            : isDragging
              ? 'border-[#C49A35] bg-[#C49A35]/10'
              : effectiveError
                ? 'border-red-500 bg-red-50/40'
                : 'border-[#DCE2E8] bg-[#F4F5F6]/70 hover:border-[#082840] hover:bg-[#F4F5F6]'
        }`}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept}
          multiple={mode === 'multiple'}
          disabled={disabled}
          className="sr-only"
          onChange={(e) => {
            processFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <UploadCloud aria-hidden="true" className="mb-2.5 h-8 w-8 text-[#082840]" />
        <p id={`${inputId}-title`} className="text-sm font-semibold text-[#082840]">
          {title}
        </p>
        <p className="mt-1 text-xs text-[#485563]">{hint}</p>
      </div>

      {effectiveError ? (
        <p role="alert" className="text-xs font-medium text-red-700">
          {effectiveError}
        </p>
      ) : null}

      {files.length > 0 ? (
        <ul className="divide-y divide-[#DCE2E8] border border-[#DCE2E8] bg-white">
          {files.map((file, idx) => {
            const category = getCategoryLabel ? getCategoryLabel(file) : undefined;
            return (
              <li
                key={`${file.name}-${file.size}-${idx}`}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  {renderCategoryIcon(category?.key)}
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#082840]">{file.name}</p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#485563]">
                      <span className="tabular-nums">{formatFileSize(file.size)}</span>
                      {category ? (
                        <span className="bg-[#F4F5F6] px-1.5 py-0.5 text-[11px] font-semibold text-[#082840]">
                          {category.label}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  aria-label={`${removeLabel ?? (isAr ? 'إزالة' : 'Remove')} ${file.name}`}
                  className="inline-flex shrink-0 items-center gap-1 border border-[#DCE2E8] px-2.5 py-1 text-xs font-semibold text-red-700 transition-colors hover:border-red-600 hover:bg-red-50"
                >
                  <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{removeLabel ?? (isAr ? 'إزالة' : 'Remove')}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
