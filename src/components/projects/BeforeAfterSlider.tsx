'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { MoveHorizontal } from 'lucide-react';

export interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
  title,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(5, Math.min(95, rawPercent));
    setPosition(Math.round(clamped));
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        dir="ltr"
        onPointerDown={(e) => {
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) {
            updateFromClientX(e.clientX);
          }
        }}
        className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden border border-[#DCE2E8] bg-[#061B2C]"
      >
        {/* After Image (Full Background) */}
        <Image
          src={afterImage}
          alt={`${title} — ${afterLabel}`}
          fill
          sizes="(max-width: 1024px) 100vw, 80vw"
          className="pointer-events-none object-cover"
        />

        {/* Before Image (Clipped Overlay) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeImage}
            alt={`${title} — ${beforeLabel}`}
            fill
            sizes="(max-width: 1024px) 100vw, 80vw"
            className="object-cover"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute start-3 top-3 bg-[#061B2C]/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute end-3 top-3 bg-[#C49A35] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#061B2C]">
          {afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#C49A35]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#C49A35] bg-[#082840] text-white shadow-md">
            <MoveHorizontal className="h-4 w-4 text-[#C49A35]" />
          </div>
        </div>
      </div>

      {/* Accessible Range Input */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#485563]">
          {beforeLabel}
        </span>
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={`${beforeLabel} / ${afterLabel}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="h-2 w-full cursor-pointer accent-[#C49A35]"
        />
        <span className="text-xs font-bold uppercase tracking-wider text-[#082840]">
          {afterLabel}
        </span>
      </div>
    </div>
  );
}
