import React from 'react';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
  theme?: 'light' | 'dark';
  titleAs?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  theme = 'light',
  titleAs = 'h2',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';
  const HeadingTag = titleAs;

  return (
    <div
      className={`${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-start'} ${className}`}
    >
      {eyebrow ? (
        <div
          className={`mb-3 flex items-center gap-3 ${isCentered ? 'justify-center' : 'justify-start'}`}
        >
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]"
          />
          <span
            className={`text-xs font-bold uppercase tracking-[0.16em] ${
              isDark ? 'text-[#C49A35]' : 'text-[#082840]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      ) : null}

      <HeadingTag
        className={`text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] ${
          isDark ? 'text-white' : 'text-[#082840]'
        }`}
      >
        {title}
      </HeadingTag>

      {subtitle ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${
            isDark ? 'text-slate-200' : 'text-[#485563]'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
