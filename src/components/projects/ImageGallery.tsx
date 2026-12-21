'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { Locale } from '@/types';

export interface ImageGalleryProps {
  images: string[];
  title: string;
  locale: Locale;
  closeLabel?: string;
}

export function ImageGallery({
  images,
  title,
  locale,
  closeLabel = 'Close',
}: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isRtl = locale === 'ar';

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % images.length;
    });
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      } else if (event.key === 'ArrowLeft') {
        if (isRtl) handleNext();
        else handlePrev();
      } else if (event.key === 'ArrowRight') {
        if (isRtl) handlePrev();
        else handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handleClose, handleNext, handlePrev, isRtl]);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative aspect-[16/10] w-full overflow-hidden border border-[#DCE2E8] bg-[#061B2C] text-start focus-visible:outline-2 focus-visible:outline-[#C49A35]"
            aria-label={`${title} — ${idx + 1} / ${images.length}`}
          >
            <Image
              src={src}
              alt={`${title} ${idx + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#061B2C]/0 transition-colors group-hover:bg-[#061B2C]/35"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-3 end-3 flex h-9 w-9 items-center justify-center border border-white/30 bg-[#061B2C]/85 text-white opacity-90 transition-opacity group-hover:opacity-100"
            >
              <Maximize2 className="h-4 w-4 text-[#C49A35]" />
            </span>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061B2C]/95 p-4 sm:p-8"
          onClick={handleClose}
        >
          <div
            className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <span className="tabular-nums text-xs font-bold uppercase tracking-wider text-[#C49A35]">
                {activeIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={handleClose}
                aria-label={closeLabel}
                className="inline-flex items-center gap-1.5 border border-white/25 bg-[#082840] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:border-[#C49A35] hover:text-[#C49A35]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
                <span>{closeLabel}</span>
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/20 bg-black">
              <Image
                src={images[activeIndex]}
                alt={`${title} ${activeIndex + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {images.length > 1 ? (
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="flex h-10 w-10 items-center justify-center border border-white/25 bg-[#082840] text-white transition-colors hover:border-[#C49A35] hover:text-[#C49A35]"
                >
                  <ChevronLeft aria-hidden="true" className="rtl-flip h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="flex h-10 w-10 items-center justify-center border border-white/25 bg-[#082840] text-white transition-colors hover:border-[#C49A35] hover:text-[#C49A35]"
                >
                  <ChevronRight aria-hidden="true" className="rtl-flip h-5 w-5" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
