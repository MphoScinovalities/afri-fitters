import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowDownRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { HERO_SLIDES } from '../../data/afriFittersData';

interface HeroSectionProps {
  onEnquire: () => void;
  onExploreWork: () => void;
}

const SLIDE_INTERVAL_MS = 6500;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onEnquire,
  onExploreWork,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeSlide = HERO_SLIDES[activeIndex];

  // Initial hero entrance reveal
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            delay: 0.1,
          }
        );
      }

      if (slideRefs.current[0]) {
        gsap.fromTo(
          slideRefs.current[0],
          { scale: 1.06 },
          { scale: 1.0, duration: SLIDE_INTERVAL_MS / 1000, ease: 'sine.out' }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const switchSlide = useCallback((nextIdx: number) => {
    setActiveIndex((prevIdx) => {
      if (prevIdx === nextIdx) return prevIdx;

      const prevEl = slideRefs.current[prevIdx];
      const nextEl = slideRefs.current[nextIdx];
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prevEl && nextEl && !prefersReducedMotion) {
        gsap.killTweensOf(prevEl);
        gsap.killTweensOf(nextEl);

        gsap.to(prevEl, { opacity: 0, duration: 0.85, ease: 'power2.inOut' });
        gsap.fromTo(
          nextEl,
          { opacity: 0, scale: 1.05 },
          { opacity: 1, scale: 1.0, duration: 0.95, ease: 'power2.out' }
        );
        gsap.to(nextEl, {
          scale: 1.03,
          duration: SLIDE_INTERVAL_MS / 1000,
          ease: 'none',
          delay: 0.95,
        });
      }

      return nextIdx;
    });
  }, []);

  const handleNext = useCallback(() => {
    switchSlide((activeIndex + 1) % HERO_SLIDES.length);
  }, [activeIndex, switchSlide]);

  const handlePrev = useCallback(() => {
    switchSlide((activeIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, [activeIndex, switchSlide]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(handleNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, handleNext]);

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Afri Fitters Architectural Hero"
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-end overflow-hidden bg-[#0D0D0F] pt-28"
    >
      {/* Full-Bleed High-Resolution Architectural Photography Stack */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className="absolute inset-0 will-change-transform"
            style={{
              opacity: idx === activeIndex ? 1 : 0,
              zIndex: idx === activeIndex ? 2 : 1,
            }}
          >
            <img
              src={slide.image}
              alt={slide.contextTitle}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.03]"
            />
          </div>
        ))}

        {/* Refined Architectural Vignette Scrims (Preserves Crisp Woodgrain & Lighting) */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/45 to-[#0D0D0F]/30 pointer-events-none" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0D0D0F]/85 via-[#0D0D0F]/35 to-transparent pointer-events-none" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-10 lg:pb-14">
        <div ref={contentRef} className="max-w-3xl space-y-6">
          {/* Prominent Company & Craft Eyebrow */}
          <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#0D0D0F]/75 backdrop-blur-md border border-[#C59B6D]/45 max-w-full">
            <span className="w-2 h-2 rounded-full bg-[#C59B6D] shrink-0" />
            <span className="font-mono-tech text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C59B6D] whitespace-nowrap">
              AFRI FITTERS
            </span>
            <span className="text-white/30 shrink-0">•</span>
            <span className="text-[11px] sm:text-xs font-medium text-[#FAF7F2]/85 truncate">
              {activeSlide.eyebrow}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#FAF7F2] tracking-[-0.015em] leading-[1.04]">
            Crafting Spaces.{' '}
            <span className="italic font-medium text-[#D8B48A] block sm:inline">
              Creating Experiences.
            </span>
          </h1>

          {/* Supporting Statement */}
          <p className="text-base sm:text-lg lg:text-xl text-[#FAF7F2]/85 max-w-2xl leading-relaxed font-light">
            Custom carpentry, cabinetry and interior-fitting solutions for homes, hospitality and commercial environments.
          </p>

          {/* Primary & Secondary Call-To-Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onEnquire}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-[#C59B6D] hover:bg-[#D5B084] text-[#0D0D0F] text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition-all duration-300 shadow-[0_12px_32px_rgba(197,155,109,0.32)] cursor-pointer"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-[#0D0D0F]/65 hover:bg-[#FAF7F2]/15 backdrop-blur-md text-[#FAF7F2] border border-[#FAF7F2]/25 hover:border-[#C59B6D] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="w-4 h-4 text-[#C59B6D] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom Architectural Scene & Material Scrubber */}
        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Active Scene Spec */}
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-white/8 border border-[#C59B6D]/35 flex items-center justify-center shrink-0 text-[#C59B6D]">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#FAF7F2]">
                <span>{activeSlide.contextTitle}</span>
                <span className="px-2 py-0.5 rounded bg-white/10 font-mono-tech text-[10px] text-[#C59B6D]">
                  {activeSlide.attribution}
                </span>
              </div>
              <p className="font-mono-tech text-[11px] text-[#FAF7F2]/60 mt-0.5">
                {activeSlide.materialSpec}
              </p>
            </div>
          </div>

          {/* Interactive Slide Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-3">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => switchSlide(idx)}
                    aria-label={`Show hero scene ${idx + 1}: ${slide.contextTitle}`}
                    className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#C59B6D]/20 border-[#C59B6D] text-[#FAF7F2]'
                        : 'bg-white/5 border-white/12 text-[#FAF7F2]/60 hover:text-[#FAF7F2] hover:border-white/25'
                    }`}
                  >
                    <span className="font-mono-tech text-[11px] font-semibold">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous hero photograph"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] border border-white/15 transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next hero photograph"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] border border-white/15 transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
