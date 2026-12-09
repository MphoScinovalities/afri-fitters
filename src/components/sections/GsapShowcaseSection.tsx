'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, Play, BookOpen } from 'lucide-react';
import { MASTER_CATALOGUE_ITEMS } from '@/data/catalogueData';
import { Button } from '@/components/ui/Button';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Curated 16 pure-joinery plates with zero embedded wall posters/brand text
const CLEAN_TOP_CODES = [
  'CAT-011',
  'CAT-012',
  'CAT-019',
  'CAT-020',
  'CAT-021',
  'CAT-024',
  'CAT-026',
  'CAT-028',
];

const CLEAN_BOTTOM_CODES = [
  'CAT-032',
  'CAT-034',
  'CAT-041',
  'CAT-042',
  'CAT-056',
  'CAT-058',
  'CAT-066',
  'CAT-068',
];

/**
 * CINEMATIC GSAP ANIMATION #6:
 * Dual-Rail Velocity-Reactive Infinite Architectural Filmstrip.
 * STRICT RULE: ZERO WRITING ON ANY PICTURE — Captions sit in a clean bar strictly below each image!
 */
export function GsapShowcaseSection() {
  const containerRef = useRef<HTMLElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);
  const topTweenRef = useRef<gsap.core.Tween | null>(null);
  const bottomTweenRef = useRef<gsap.core.Tween | null>(null);
  const isPausedRef = useRef(false);

  const [isPaused, setIsPaused] = useState(false);

  const topItems = MASTER_CATALOGUE_ITEMS.filter((i) => CLEAN_TOP_CODES.includes(i.code));
  const bottomItems = MASTER_CATALOGUE_ITEMS.filter((i) =>
    CLEAN_BOTTOM_CODES.includes(i.code)
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (topTrackRef.current) {
        topTweenRef.current = gsap.to(topTrackRef.current, {
          xPercent: -50,
          duration: 48,
          ease: 'none',
          repeat: -1,
        });
      }

      if (bottomTrackRef.current) {
        gsap.set(bottomTrackRef.current, { xPercent: -50 });
        bottomTweenRef.current = gsap.to(bottomTrackRef.current, {
          xPercent: 0,
          duration: 54,
          ease: 'none',
          repeat: -1,
        });
      }

      // Velocity-reactive subtle momentum boost as user scrolls past
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          if (isPausedRef.current) return;
          const velocityBoost = Math.min(2.4, 1 + Math.abs(self.getVelocity()) / 1800);
          if (topTweenRef.current) {
            gsap.to(topTweenRef.current, {
              timeScale: velocityBoost,
              duration: 0.25,
              overwrite: 'auto',
            });
            gsap.to(topTweenRef.current, {
              timeScale: 1,
              duration: 0.7,
              delay: 0.25,
              overwrite: 'auto',
            });
          }
          if (bottomTweenRef.current) {
            gsap.to(bottomTweenRef.current, {
              timeScale: velocityBoost,
              duration: 0.25,
              overwrite: 'auto',
            });
            gsap.to(bottomTweenRef.current, {
              timeScale: 1,
              duration: 0.7,
              delay: 0.25,
              overwrite: 'auto',
            });
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const syncPlayState = (shouldPause: boolean) => {
    const targetScale = shouldPause ? 0 : 1;
    if (topTweenRef.current) {
      gsap.to(topTweenRef.current, { timeScale: targetScale, duration: 0.4 });
    }
    if (bottomTweenRef.current) {
      gsap.to(bottomTweenRef.current, { timeScale: targetScale, duration: 0.4 });
    }
  };

  const toggleManualPause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      isPausedRef.current = next;
      syncPlayState(next);
      return next;
    });
  };

  const topLoop = [...topItems, ...topItems];
  const bottomLoop = [...bottomItems, ...bottomItems];

  return (
    <section
      ref={containerRef}
      aria-labelledby="kinetic-gallery-heading"
      className="py-20 sm:py-24 bg-charcoal-950 text-ivory-100 border-b border-bronze-500/30 overflow-hidden architectural-grid-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-bronze-400 inline-block" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] font-bold text-bronze-300">
                Architectural Joinery in Motion
              </span>
            </div>

            <h2
              id="kinetic-gallery-heading"
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-display font-bold text-ivory-50 leading-[1.08]"
            >
              Craftsmanship Gallery &amp;{' '}
              <span className="italic font-semibold text-bronze-300">
                93-Piece Master Catalogue.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-ivory-200/75 leading-relaxed">
              Every photograph is presented completely unobstructed so timber grain, stone mitres, and lighting lines speak for themselves. Open the full catalogue to inspect all 93 installations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleManualPause}
              aria-label={isPaused ? 'Resume gallery motion' : 'Pause gallery motion'}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-sm bg-charcoal-900 hover:bg-charcoal-850 border border-bronze-400/40 text-xs font-mono font-bold uppercase tracking-wider text-ivory-100 transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-bronze-300" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-bronze-300" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <Button
              variant="primary"
              size="md"
              withArrow
              href="/catalogue"
              icon={<BookOpen className="w-4 h-4" />}
            >
              Open Full Catalogue (93)
            </Button>
          </div>
        </div>
      </div>

      {/* Dual Opposing GSAP Kinetic Rails — ZERO WRITING ON PICTURES! */}
      <div
        className="space-y-6 select-none"
        onMouseEnter={() => {
          if (!isPausedRef.current) syncPlayState(true);
        }}
        onMouseLeave={() => {
          if (!isPausedRef.current) syncPlayState(false);
        }}
      >
        {/* Top Rail */}
        <div className="relative w-full overflow-hidden">
          <div ref={topTrackRef} className="flex w-max gap-5 px-2.5 will-change-transform">
            {topLoop.map((item, idx) => (
              <Link
                key={`top-${item.id}-${idx}`}
                href={`/catalogue?code=${item.code}`}
                className="group w-[290px] sm:w-[350px] bg-charcoal-900 border border-charcoal-750 hover:border-bronze-400 rounded-sm overflow-hidden shrink-0 transition-colors"
              >
                {/* 100% Pure Picture Frame — Zero Overlaid Text */}
                <div className="aspect-[16/11] w-full overflow-hidden bg-charcoal-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                {/* Separate Caption Strip Below the Image */}
                <div className="p-3.5 border-t border-charcoal-800 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-ivory-100 truncate group-hover:text-bronze-300 transition-colors">
                    {item.title}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-bronze-400 shrink-0">
                    {item.code}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Rail */}
        <div className="relative w-full overflow-hidden">
          <div ref={bottomTrackRef} className="flex w-max gap-5 px-2.5 will-change-transform">
            {bottomLoop.map((item, idx) => (
              <Link
                key={`bottom-${item.id}-${idx}`}
                href={`/catalogue?code=${item.code}`}
                className="group w-[290px] sm:w-[350px] bg-charcoal-900 border border-charcoal-750 hover:border-bronze-400 rounded-sm overflow-hidden shrink-0 transition-colors"
              >
                {/* 100% Pure Picture Frame — Zero Overlaid Text */}
                <div className="aspect-[16/11] w-full overflow-hidden bg-charcoal-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                {/* Separate Caption Strip Below the Image */}
                <div className="p-3.5 border-t border-charcoal-800 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-ivory-100 truncate group-hover:text-bronze-300 transition-colors">
                    {item.title}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-bronze-400 shrink-0">
                    {item.code}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
