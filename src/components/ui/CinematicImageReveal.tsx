'use client';

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface CinematicImageRevealProps {
  src: string;
  alt: string;
  aspectRatio?: 'video' | 'square' | 'portrait' | 'wide' | 'editorial' | 'auto';
  wipeDirection?: 'up' | 'left' | 'right';
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  onClick?: () => void;
}

/**
 * CINEMATIC GSAP ANIMATION #3:
 * Dual-Shutter Architectural Curtain Wipe & Counter-Scale Lens Settle.
 * STRICT RULE: ZERO WRITING, ZERO TEXT, AND ZERO DARK TEXT-SCRIMS ON THE PICTURE!
 */
export function CinematicImageReveal({
  src,
  alt,
  aspectRatio = 'editorial',
  wipeDirection = 'up',
  priority = false,
  className,
  imageClassName,
  onClick,
}: CinematicImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const darkCurtainRef = useRef<HTMLDivElement>(null);
  const bronzeCurtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      if (darkCurtainRef.current) darkCurtainRef.current.style.display = 'none';
      if (bronzeCurtainRef.current) bronzeCurtainRef.current.style.display = 'none';
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 89%',
          toggleActions: 'play none none none',
        },
      });

      const axisProp = wipeDirection === 'up' ? 'yPercent' : 'xPercent';
      const targetVal = wipeDirection === 'right' ? 102 : -102;

      tl.to(darkCurtainRef.current, {
        [axisProp]: targetVal,
        duration: 0.78,
        ease: 'power4.inOut',
      })
        .to(
          bronzeCurtainRef.current,
          {
            [axisProp]: targetVal,
            duration: 0.78,
            ease: 'power4.inOut',
          },
          '-=0.64'
        )
        .fromTo(
          imgWrapRef.current,
          { scale: 1.13 },
          { scale: 1, duration: 1.05, ease: 'power3.out' },
          '-=0.72'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [wipeDirection]);

  const aspectClasses = {
    video: 'aspect-video',
    editorial: 'aspect-[4/3]',
    square: 'aspect-square',
    portrait: 'aspect-[4/5]',
    wide: 'aspect-[16/9]',
    auto: '',
  }[aspectRatio];

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      className={cn(
        'relative overflow-hidden bg-ivory-200 border border-ivory-300 rounded-sm group',
        aspectClasses,
        onClick && 'cursor-pointer',
        className
      )}
    >
      {/* Pure Unobstructed Photograph — Zero Writing, Zero Overlaid Badges */}
      <div ref={imgWrapRef} className="relative w-full h-full origin-center will-change-transform">
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={cn(
            'w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]',
            imageClassName
          )}
        />
      </div>

      {/* Transient GSAP Entrance Curtains (Slide 100% out of frame on reveal) */}
      <div
        ref={bronzeCurtainRef}
        aria-hidden="true"
        className="absolute inset-0 bg-bronze-400 z-10 pointer-events-none will-change-transform"
      />
      <div
        ref={darkCurtainRef}
        aria-hidden="true"
        className="absolute inset-0 bg-charcoal-950 z-20 pointer-events-none will-change-transform"
      />
    </div>
  );
}
