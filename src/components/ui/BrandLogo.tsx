'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'full' | 'symbol' | 'dark-surface';
  className?: string;
}

export function BrandLogo({ size = 'md', variant = 'full', className }: BrandLogoProps) {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  }[size];

  const isDarkSurface = variant === 'dark-surface';

  return (
    <div className={cn('flex items-center gap-3.5 select-none', className)}>
      {/* Precision Architectural Mitered Joinery & Dovetail Emblem */}
      <div
        className={cn(
          'relative shrink-0 rounded-sm border flex items-center justify-center',
          iconSizes,
          isDarkSurface
            ? 'bg-charcoal-900 border-bronze-400/70'
            : 'bg-charcoal-950 border-bronze-500/80 shadow-sm'
        )}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[74%] h-[74%]"
          aria-hidden="true"
        >
          {/* Architectural Outer Framing Square */}
          <path
            d="M8 15V8H15M33 8H40V15M40 33V40H33M15 40H8V33"
            stroke="#C5A880"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          {/* Precision Mitered Monogram A + F */}
          <path
            d="M14 33L21.5 14H24.2L30.5 33M16.8 26.8H27.4"
            stroke="#FAF7F2"
            strokeWidth="2.6"
            strokeLinecap="square"
          />
          <path
            d="M27.5 14H35.5M27.5 22.2H34"
            stroke="#C5A880"
            strokeWidth="2.6"
            strokeLinecap="square"
          />
        </svg>
      </div>

      {variant !== 'symbol' && (
        <div className="flex flex-col">
          <span
            className={cn(
              'font-sans text-base sm:text-lg font-extrabold tracking-[0.18em] uppercase leading-none',
              isDarkSurface ? 'text-ivory-50' : 'text-charcoal-950'
            )}
          >
            AFRI<span className="text-bronze-500">FITTERS</span>
          </span>
          <span
            className={cn(
              'text-[10px] sm:text-[10.5px] font-mono font-semibold tracking-[0.15em] uppercase mt-1.5 leading-none',
              isDarkSurface ? 'text-ivory-300/80' : 'text-charcoal-600'
            )}
          >
            CARPENTRY • JOINERY • INTERIORS
          </span>
        </div>
      )}
    </div>
  );
}
