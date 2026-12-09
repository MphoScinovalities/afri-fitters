'use client';

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedCounterProps {
  value: string;
  label: string;
  sub?: string;
  className?: string;
}

/**
 * CINEMATIC GSAP ANIMATION #4:
 * Scroll-Triggered Precision Telemetry Counter + Top Bronze Hairline Sweep
 */
export function AnimatedCounter({ value, label, sub, className }: AnimatedCounterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return;

    const match = value.match(/^([+\-]?\d+\.?\d*)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const targetNumber = parseFloat(match[1]);
    const suffix = match[2] || '';
    const isDecimal = match[1].includes('.');
    const decimalPlaces = isDecimal ? match[1].split('.')[1].length : 0;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const counterObj = { count: 0 };

    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.to(counterObj, {
        count: targetNumber,
        duration: 1.35,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          const current =
            decimalPlaces > 0
              ? counterObj.count.toFixed(decimalPlaces)
              : Math.round(counterObj.count).toString();
          setDisplayValue(`${current}${suffix}`);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [value]);

  return (
    <div
      ref={containerRef}
      className={cn(
        'flex flex-col p-6 sm:p-7 bg-white border border-ivory-300 rounded-sm float-card-shadow relative overflow-hidden group',
        className
      )}
    >
      <div
        ref={barRef}
        className="absolute top-0 left-0 w-full h-[2.5px] bg-bronze-400 origin-left"
      />
      <span className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-charcoal-950 tracking-tight">
        {displayValue}
      </span>
      <span className="mt-2 text-xs sm:text-sm font-mono uppercase tracking-wider font-bold text-bronze-600">
        {label}
      </span>
      {sub && (
        <span className="mt-1 text-xs text-charcoal-600 font-normal leading-relaxed">
          {sub}
        </span>
      )}
    </div>
  );
}
