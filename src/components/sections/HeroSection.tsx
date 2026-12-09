'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ChevronLeft, ChevronRight, ShieldCheck, Hammer, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StaggerTextReveal } from '@/components/ui/StaggerTextReveal';
import { useQuoteModal } from '@/components/layout/PageShell';

interface CleanHeroSlide {
  id: string;
  code: string;
  division: string;
  title: string;
  materials: string;
  image: string;
  alt: string;
}

/**
 * 8 Pure Architectural Joinery Slides — Curated for crystal-clear carpentry & zero embedded posters/text.
 * STRICT RULE: ZERO WRITING OVERLAID ON THE PHOTOGRAPHS.
 */
const CLEAN_HERO_SLIDES: CleanHeroSlide[] = [
  {
    id: 'curved-stone-reception',
    code: 'CAT-040',
    division: 'Reception & Commercial Interiors',
    title: 'Sculpted Curved Quartz & Fluted Oak Reception Counter',
    materials: 'Veined Engineered Quartz • Solid Fluted Oak • Acoustic Wall Battens',
    image: '/images/hero/hero-curved-reception.webp',
    alt: 'Custom curved veined quartz and fluted oak reception counter in a corporate lobby',
  },
  {
    id: 'illuminated-island-bar',
    code: 'CAT-054',
    division: 'Specialised Illuminated Fittings',
    title: 'Under-Lit Geometric Bar Counter & Perforated Feature Screen',
    materials: 'CNC Geometric Fascia • Concealed Linear LED • Solid Surface Countertop',
    image: '/images/hero/hero-illuminated-island.webp',
    alt: 'Illuminated geometric bar island counter with warm concealed LED strip lighting',
  },
  {
    id: 'hospitality-dining-joinery',
    code: 'CAT-050',
    division: 'Hospitality Environments',
    title: 'Curved Leather Banquettes, Ceiling Lattice & Timber Wall Panelling',
    materials: 'Hardwood Wall Battens • Overhead Timber Grid • Contract Booth Upholstery',
    image: '/images/hero/hero-hospitality-dining.webp',
    alt: 'Hospitality dining room featuring curved leather banquettes and overhead timber ceiling lattice',
  },
  {
    id: 'luxury-walnut-kitchen',
    code: 'CAT-010',
    division: 'Residential Custom Carpentry',
    title: 'Walnut, Frosted Glass & Waterfall Quartz Designer Kitchen',
    materials: 'Warm Walnut Framing • Waterfall White Quartz • Floating Hardwood Shelves',
    image: '/images/hero/hero-luxury-kitchen.webp',
    alt: 'Contemporary designer kitchen with walnut cabinetry, frosted glass upper doors, and waterfall quartz peninsula',
  },
  {
    id: 'charcoal-lobby-joinery',
    code: 'CAT-077',
    division: 'Commercial Reception Suites',
    title: 'Matte-Charcoal Waterfall Desk & Full-Wall Structural Timber Joinery',
    materials: 'Mitered Matte Anthracite Counter • Structural Timber Wall Cabinetry',
    image: '/images/hero/hero-charcoal-timber-lobby.webp',
    alt: 'Matte charcoal waterfall reception desk paired with floor-to-ceiling timber wall cabinetry',
  },
  {
    id: 'coffered-pos-counter',
    code: 'CAT-072',
    division: 'Commercial Shopfitting',
    title: 'Multi-Tone Hardwood Slat Counter & 3D Coffered Timber Bulkhead',
    materials: 'Stained Multi-Tone Hardwood Strips • Geometric Ceiling Grid • Dark Stone Top',
    image: '/images/hero/hero-coffered-restaurant-pos.webp',
    alt: 'Commercial restaurant service counter built from horizontal multi-tone hardwood slats beneath a coffered ceiling',
  },
  {
    id: 'concourse-vitrine-counter',
    code: 'CAT-078',
    division: 'Shopping Centre Installations',
    title: 'High-Gloss Slatted Concourse Counter & Curved Glass Display Vitrine',
    materials: 'High-Gloss Black Horizontal Slats • Chrome Reveal Strips • Glass Showcase',
    image: '/images/hero/hero-cinema-pastry-bar.webp',
    alt: 'Shopping centre concourse cafe counter with gloss black slats and curved glass display case',
  },
  {
    id: 'bolstered-curved-desk',
    code: 'CAT-079',
    division: 'Bespoke Front-Desk Architecture',
    title: 'Curved Triple-Bolster Upholstered Access Reception Station',
    materials: 'Tight-Radius Curved Subframe • Upholstered Bolsters • Solid White Worktop',
    image: '/images/hero/hero-bolstered-teal-desk.webp',
    alt: 'Custom curved reception desk featuring three horizontal upholstered bolsters and white worktop',
  },
];

const SLIDE_DURATION_SEC = 5.6;

/**
 * CINEMATIC GSAP ANIMATION #1:
 * Split Architectural Hero Stage — Zero Writing on the Photographs!
 * Dual-blade shutter curtain parting + GSAP crossfade + continuous Ken-Burns lens push + GSAP progress timeline bar.
 */
export function HeroSection() {
  const { openQuoteModal } = useQuoteModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const leftBladeRef = useRef<HTMLDivElement>(null);
  const rightBladeRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);

  const activeSlide = CLEAN_HERO_SLIDES[activeIndex];

  // Initial Dual-Shutter Architectural Unveil
  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      if (leftBladeRef.current) leftBladeRef.current.style.display = 'none';
      if (rightBladeRef.current) rightBladeRef.current.style.display = 'none';
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.inOut' } });
      tl.to(leftBladeRef.current, { xPercent: -102, duration: 0.95 })
        .to(rightBladeRef.current, { xPercent: 102, duration: 0.95 }, '<')
        .fromTo(
          '.gsap-hero-fade',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
          '-=0.55'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goToSlide = useCallback((nextIdx: number) => {
    setActiveIndex(nextIdx);
  }, []);

  // GSAP Continuous Ken-Burns Lens Push + Live Progress Bar + Metadata Slide Refresh
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const currentImg = imgRefs.current[activeIndex];

    if (!prefersReducedMotion && currentImg) {
      gsap.killTweensOf(currentImg);
      gsap.fromTo(
        currentImg,
        { scale: 1.07 },
        { scale: 1.0, duration: SLIDE_DURATION_SEC + 0.6, ease: 'sine.out' }
      );
    }

    if (!prefersReducedMotion && metaRef.current) {
      gsap.fromTo(
        metaRef.current,
        { opacity: 0.35, y: 6 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }

    if (progressTweenRef.current) {
      progressTweenRef.current.kill();
    }

    if (progressRef.current) {
      gsap.set(progressRef.current, { scaleX: 0 });
      if (!isPaused) {
        progressTweenRef.current = gsap.to(progressRef.current, {
          scaleX: 1,
          duration: SLIDE_DURATION_SEC,
          ease: 'none',
          onComplete: () => {
            setActiveIndex((prev) => (prev + 1) % CLEAN_HERO_SLIDES.length);
          },
        });
      }
    }

    return () => {
      if (progressTweenRef.current) progressTweenRef.current.kill();
    };
  }, [activeIndex, isPaused]);

  const handlePrev = () => {
    goToSlide((activeIndex - 1 + CLEAN_HERO_SLIDES.length) % CLEAN_HERO_SLIDES.length);
  };

  const handleNext = () => {
    goToSlide((activeIndex + 1) % CLEAN_HERO_SLIDES.length);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="AfriFitters Architectural Joinery & Interior Fitting Introduction"
      className="relative bg-ivory-100 border-b border-ivory-300 architectural-grid-bg pt-8 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT 5 COLUMNS: Editorial Brand Copy & Primary Actions (Outside the Picture!) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="gsap-hero-fade inline-flex items-center gap-2.5 px-3 py-1.5 rounded-sm bg-bronze-100 border border-bronze-400">
              <span className="w-2 h-2 rounded-full bg-bronze-600" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] font-bold text-bronze-700">
                AfriSMME Hub Specialist Division
              </span>
            </div>

            <StaggerTextReveal
              as="h1"
              immediate
              delay={0.12}
              className="text-4xl sm:text-5xl xl:text-[3.55rem] leading-[1.06] font-display font-bold text-charcoal-950 tracking-tight"
              lines={[
                'Precision Carpentry,',
                <>
                  Custom Cabinetry &amp;{' '}
                  <span className="italic font-semibold text-bronze-600">
                    Interior Fitting.
                  </span>
                </>,
              ]}
            />

            <p className="gsap-hero-fade text-base sm:text-lg text-charcoal-700 leading-relaxed max-w-xl">
              AfriFitters designs, fabricates, and installs bespoke reception desks, commercial shopfitting, hospitality bars, restaurant banquettes, and custom residential cabinetry across Johannesburg, Pretoria, and South Africa.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="gsap-hero-fade flex flex-wrap items-center gap-3.5 pt-1">
              <Button
                variant="primary"
                size="lg"
                withArrow
                onClick={() => openQuoteModal(null, null)}
              >
                Request a Quote
              </Button>

              <Button variant="secondary" size="lg" href="/services">
                Explore Our Services
              </Button>
            </div>

            {/* Operational Credentials */}
            <div className="gsap-hero-fade pt-4 border-t border-ivory-300 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium text-charcoal-800">
              <div className="flex items-center gap-2">
                <Hammer className="w-4 h-4 text-bronze-600 shrink-0" />
                <span>Lyndhurst Workshop Pre-Assembled</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Phased Commercial &amp; Home Fitting</span>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLUMNS: 100% Pure, Unobstructed Architectural Photography Stage (ZERO WRITING ON PICTURES!) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-2.5 sm:p-3 border border-ivory-300 rounded-sm shadow-architectural">
              {/* Pure Image Frame — Zero Text, Zero Badges, Zero Overlays */}
              <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden bg-charcoal-950 rounded-sm">
                {CLEAN_HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                        isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      <img
                        ref={(el) => {
                          imgRefs.current[idx] = el;
                        }}
                        src={slide.image}
                        alt={slide.alt}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover object-center will-change-transform"
                      />
                    </div>
                  );
                })}

                {/* Dual Architectural Shutter Blades (Part outward to reveal 100% clean picture) */}
                <div
                  ref={leftBladeRef}
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1/2 bg-charcoal-950 border-r border-bronze-400/50 z-30 pointer-events-none will-change-transform"
                />
                <div
                  ref={rightBladeRef}
                  aria-hidden="true"
                  className="absolute inset-y-0 right-0 w-1/2 bg-charcoal-950 border-l border-bronze-400/50 z-30 pointer-events-none will-change-transform"
                />
              </div>

              {/* GSAP Timeline Progress Bar (Outside & Below Picture!) */}
              <div className="w-full h-[3px] bg-ivory-200 mt-2.5 overflow-hidden">
                <div
                  ref={progressRef}
                  className="h-full w-full bg-bronze-500 origin-left will-change-transform"
                />
              </div>

              {/* Architectural Caption & Slide Controls Bar (Strictly Below the Picture!) */}
              <div className="pt-3 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div ref={metaRef} className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-bronze-600 font-bold">
                    <span>
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(CLEAN_HERO_SLIDES.length).padStart(2, '0')}
                    </span>
                    <span className="text-ivory-400">•</span>
                    <span>{activeSlide.division}</span>
                    <span className="text-ivory-400">•</span>
                    <span className="text-charcoal-500">{activeSlide.code}</span>
                  </div>
                  <p className="font-display text-lg sm:text-xl font-bold text-charcoal-950 truncate mt-0.5">
                    {activeSlide.title}
                  </p>
                  <p className="text-xs text-charcoal-600 truncate">
                    {activeSlide.materials}
                  </p>
                </div>

                {/* Tactile Controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                    className="w-9 h-9 rounded-sm bg-ivory-100 hover:bg-bronze-100 border border-ivory-300 hover:border-bronze-400 text-charcoal-900 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <Play className="w-3.5 h-3.5 text-bronze-600" />
                    ) : (
                      <Pause className="w-3.5 h-3.5 text-bronze-600" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project photograph"
                    className="w-9 h-9 rounded-sm bg-ivory-100 hover:bg-bronze-400 border border-ivory-300 hover:border-bronze-500 text-charcoal-950 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project photograph"
                    className="w-9 h-9 rounded-sm bg-ivory-100 hover:bg-bronze-400 border border-ivory-300 hover:border-bronze-500 text-charcoal-950 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Clean Thumbnail Strip Below Caption (Pure Thumbnails, Zero Text on Thumbnails) */}
              <div className="mt-3 pt-3 border-t border-ivory-200 grid grid-cols-8 gap-1.5">
                {CLEAN_HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Select photograph ${idx + 1}: ${slide.title}`}
                      className={`relative aspect-[4/3] overflow-hidden rounded-sm border transition-all cursor-pointer ${
                        isActive
                          ? 'border-bronze-600 ring-2 ring-bronze-400 opacity-100'
                          : 'border-ivory-300 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
