'use client';

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SectionHeadingProps {
  badge?: string;
  numberTag?: string;
  title: string;
  highlightedTitle?: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  badge,
  numberTag,
  title,
  highlightedTitle,
  description,
  align = 'left',
  theme = 'light',
  className,
}: SectionHeadingProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !wrapRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const items = wrapRef.current?.querySelectorAll('.gsap-heading-item');
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wrapRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (ruleRef.current) {
        gsap.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: wrapRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const isDark = theme === 'dark';
  const alignClass =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div ref={wrapRef} className={cn('flex flex-col max-w-3xl mb-10 sm:mb-14', alignClass, className)}>
      <div className="gsap-heading-item flex items-center gap-2.5 mb-3">
        <span className="w-5 h-[1.5px] bg-bronze-400 inline-block" />
        {numberTag && (
          <span
            className={cn(
              'font-mono text-xs tracking-widest font-bold px-2.5 py-0.5 rounded-sm border',
              isDark
                ? 'text-bronze-300 border-bronze-400/45 bg-charcoal-900'
                : 'text-bronze-700 border-bronze-400 bg-bronze-100'
            )}
          >
            {numberTag}
          </span>
        )}
        {badge && (
          <span
            className={cn(
              'font-mono text-xs tracking-[0.18em] uppercase font-bold',
              isDark ? 'text-bronze-300' : 'text-bronze-600'
            )}
          >
            {badge}
          </span>
        )}
      </div>

      <h2
        className={cn(
          'gsap-heading-item text-3xl sm:text-4xl lg:text-[2.85rem] font-display font-bold tracking-tight leading-[1.08] text-balance',
          isDark ? 'text-ivory-50' : 'text-charcoal-950'
        )}
      >
        {title}{' '}
        {highlightedTitle && (
          <span
            className={cn(
              'font-semibold italic font-display',
              isDark ? 'text-bronze-300' : 'text-bronze-600'
            )}
          >
            {highlightedTitle}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={cn(
            'gsap-heading-item mt-4 text-lead font-normal leading-relaxed text-pretty max-w-2xl',
            isDark ? 'text-ivory-200/80' : 'text-charcoal-700'
          )}
        >
          {description}
        </p>
      )}

      <div
        ref={ruleRef}
        className={cn(
          'w-16 h-[2px] bg-bronze-400 mt-5',
          align === 'center' ? 'mx-auto origin-center' : 'origin-left'
        )}
      />
    </div>
  );
}
