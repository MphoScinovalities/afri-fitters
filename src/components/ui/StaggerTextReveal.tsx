'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface StaggerTextRevealProps {
  lines: (string | React.ReactNode)[];
  as?: 'h1' | 'h2' | 'h3' | 'div';
  className?: string;
  lineClassName?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * CINEMATIC GSAP ANIMATION #2:
 * Masked Line-by-Line Editorial Typography Reveal (overflow-hidden line masks + yPercent/skewY stagger)
 */
export function StaggerTextReveal({
  lines,
  as: Component = 'h2',
  className,
  lineClassName,
  delay = 0,
  immediate = false,
}: StaggerTextRevealProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !rootRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const lineEls = rootRef.current?.querySelectorAll('.gsap-mask-line-inner');
      if (!lineEls || lineEls.length === 0) return;

      gsap.fromTo(
        lineEls,
        {
          yPercent: 112,
          skewY: 1.8,
          opacity: 0,
        },
        {
          yPercent: 0,
          skewY: 0,
          opacity: 1,
          duration: 0.85,
          delay,
          stagger: 0.11,
          ease: 'power4.out',
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: rootRef.current,
                  start: 'top 88%',
                  toggleActions: 'play none none none',
                },
              }),
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [delay, immediate]);

  return (
    <Component ref={rootRef as any} className={cn(className)}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pb-[0.06em]">
          <span
            className={cn(
              'gsap-mask-line-inner block will-change-transform',
              lineClassName
            )}
          >
            {line}
          </span>
        </span>
      ))}
    </Component>
  );
}
