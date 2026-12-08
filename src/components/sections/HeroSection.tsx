import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { HERO_SLIDES } from '../../data/afriFittersData';

interface HeroSectionProps {
  onOpenQuote: () => void;
  onExploreWork: () => void;
  onOpenCatalogue: () => void;
}

const SLIDE_INTERVAL_MS = 6500;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenQuote,
  onExploreWork,
  onOpenCatalogue,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.08,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const activeImg = imgRefs.current[activeIndex];
    if (!activeImg) return;

    gsap.killTweensOf(activeImg);
    gsap.fromTo(
      activeImg,
      { scale: 1.05 },
      { scale: 1.0, duration: SLIDE_INTERVAL_MS / 1000, ease: 'sine.out' }
    );
  }, [activeIndex]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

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
      className="relative min-h-[86vh] lg:min-h-[90vh] flex flex-col justify-between overflow-hidden bg-[#0D0D0F] border-b border-white/10 select-none"
    >
      {/* 1. Large Cleaned High-Definition Afri Fitters Photography */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-[2]' : 'opacity-0 z-[1] pointer-events-none'
              }`}
            >
              <img
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                src={slide.image}
                alt={slide.contextTitle}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover object-center brightness-[0.95] contrast-[1.03] will-change-transform"
              />
            </div>
          );
        })}

        {/* Targeted Gradient Keeping Craftsmanship Crisp and Clear */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0D0D0F]/94 via-[#0D0D0F]/32 to-transparent pointer-events-none" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0D0D0F]/82 via-[#0D0D0F]/25 to-transparent hidden lg:block pointer-events-none" />
      </div>

      {/* 2. Top Architectural Status & Application Badges */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 w-full flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#C59B6D]/45 text-xs font-bold uppercase tracking-wider text-[#C59B6D] shadow-lg max-w-full">
          <span className="w-2 h-2 rounded-full bg-[#C59B6D] animate-pulse shrink-0" />
          <span className="truncate">{activeSlide.eyebrow}</span>
        </div>

        <div className="hidden md:flex items-center gap-2.5 text-xs font-medium text-[#FAF7F2]/85 bg-black/55 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
          <span className="text-[#FAF7F2]/55">Application:</span>
          <span className="text-[#FAF7F2] font-semibold">{activeSlide.sector}</span>
        </div>
      </div>

      {/* 3. Main Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 mt-auto mb-8 sm:mb-10 w-full">
        <div ref={contentRef} className="max-w-3xl space-y-4 sm:space-y-5">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#FAF7F2] tracking-[-0.015em] leading-[1.04] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
            Crafting Spaces.{' '}
            <span className="italic font-medium text-[#D8B48A] block sm:inline">
              Creating Experiences.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#FAF7F2]/90 leading-relaxed font-light max-w-2xl drop-shadow">
            Custom carpentry, cabinetry and interior-fitting solutions for homes, hospitality and commercial environments.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreWork}
              className="px-7 py-4 bg-gradient-to-r from-[#C59B6D] to-[#D8B48A] hover:from-[#D8B48A] hover:to-[#C59B6D] text-[#0D0D0F] font-extrabold text-xs sm:text-sm uppercase tracking-[0.13em] rounded-xl shadow-xl hover:shadow-[#C59B6D]/30 transition-all duration-300 flex items-center gap-2.5 cursor-pointer"
            >
              <span>Explore Our Work</span>
              <ArrowDown className="w-4 h-4 text-[#0D0D0F] animate-bounce" />
            </button>

            <button
              type="button"
              onClick={onOpenQuote}
              className="px-6 py-4 bg-black/55 hover:bg-white/15 backdrop-blur-md text-[#FAF7F2] font-bold text-xs sm:text-sm uppercase tracking-[0.13em] rounded-xl border border-white/25 hover:border-[#C59B6D] transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span>Request Project Quote</span>
              <ArrowRight className="w-4 h-4 text-[#C59B6D]" />
            </button>

            <button
              type="button"
              onClick={onOpenCatalogue}
              className="px-5 py-4 bg-[#151619]/80 hover:bg-[#C59B6D]/25 backdrop-blur-md text-[#D8B48A] font-bold text-xs sm:text-sm uppercase tracking-[0.13em] rounded-xl border border-[#C59B6D]/45 hover:border-[#D8B48A] transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span>Master Catalogue (93)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Clean Craftsmanship & Gauteng Trust Row */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-[#FAF7F2]/80 font-medium pt-1">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              SABS Commercial-Grade Timber, Stone &amp; LED Integration
            </span>
            <span className="hidden sm:inline-block text-white/30">•</span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-[#C59B6D] shrink-0" />
              Turnkey Site Measure, Lyndhurst Workshop Fabrication &amp; Fitting
            </span>
          </div>
        </div>
      </div>

      {/* 4. Bottom Interactive Thumbnail Scrubber (Matching Afri Fans / VentAxis Specification) */}
      <div className="relative z-20 w-full bg-black/85 backdrop-blur-xl border-t border-white/12 py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Joinery Installation"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] transition-all flex items-center justify-center cursor-pointer border border-white/15"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Joinery Installation"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] transition-all flex items-center justify-center cursor-pointer border border-white/15"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none flex-1 justify-start">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`px-3 py-1.5 rounded-lg text-left transition-all duration-300 flex items-center gap-2.5 border shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white/15 text-[#FAF7F2] border-[#C59B6D] shadow-md ring-1 ring-[#C59B6D]'
                      : 'bg-white/5 hover:bg-white/10 text-[#FAF7F2]/70 border-white/10'
                  }`}
                >
                  <div className="w-7 h-7 rounded-md overflow-hidden shrink-0 border border-white/20 bg-black/40">
                    <img
                      src={slide.image}
                      alt={slide.eyebrow}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="font-bold text-xs whitespace-nowrap">
                    <span className="font-mono-tech text-[#C59B6D] mr-1.5">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={isActive ? 'text-[#FAF7F2]' : 'text-[#FAF7F2]/75'}>
                      {slide.eyebrow}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs font-mono-tech font-bold text-[#FAF7F2]/50 shrink-0">
            <span className="text-[#C59B6D]">{String(activeIndex + 1).padStart(2, '0')}</span>
            <span>/</span>
            <span>{String(HERO_SLIDES.length).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
