import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  BookOpen,
  Pause,
  Play,
  ArrowUpRight,
  Sparkles,
  Layers,
} from 'lucide-react';
import {
  GSAP_BOTTOM_RAIL_ITEMS,
  GSAP_TOP_RAIL_ITEMS,
  MASTER_CATALOGUE_ITEMS,
} from '../../data/catalogueData';
import { CatalogueItem } from '../../types';

interface GsapShowcaseSectionProps {
  onOpenCataloguePage: (initialCategory?: CatalogueItem['category']) => void;
  onInspectCatalogueItem: (item: CatalogueItem) => void;
}

export const GsapShowcaseSection: React.FC<GsapShowcaseSectionProps> = ({
  onOpenCataloguePage,
  onInspectCatalogueItem,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);
  const topTweenRef = useRef<gsap.core.Tween | null>(null);
  const bottomTweenRef = useRef<gsap.core.Tween | null>(null);

  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (topTrackRef.current) {
        topTweenRef.current = gsap.to(topTrackRef.current, {
          xPercent: -50,
          duration: 46,
          ease: 'none',
          repeat: -1,
        });
      }

      if (bottomTrackRef.current) {
        gsap.set(bottomTrackRef.current, { xPercent: -50 });
        bottomTweenRef.current = gsap.to(bottomTrackRef.current, {
          xPercent: 0,
          duration: 52,
          ease: 'none',
          repeat: -1,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const syncPlayState = (shouldPause: boolean) => {
    const targetScale = shouldPause ? 0 : 1;
    if (topTweenRef.current) {
      gsap.to(topTweenRef.current, { timeScale: targetScale, duration: 0.45 });
    }
    if (bottomTweenRef.current) {
      gsap.to(bottomTweenRef.current, { timeScale: targetScale, duration: 0.45 });
    }
  };

  const toggleManualPause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      syncPlayState(next);
      return next;
    });
  };

  // Duplicate arrays once for seamless infinite -50% GSAP loop
  const topLoop = [...GSAP_TOP_RAIL_ITEMS, ...GSAP_TOP_RAIL_ITEMS];
  const bottomLoop = [...GSAP_BOTTOM_RAIL_ITEMS, ...GSAP_BOTTOM_RAIL_ITEMS];

  return (
    <section
      id="catalogue-showcase"
      ref={containerRef}
      aria-labelledby="gsap-showcase-heading"
      className="py-20 lg:py-26 bg-[#0B0B0D] text-[#FAF7F2] border-y border-white/10 overflow-hidden relative"
    >
      {/* Header & Catalogue CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C59B6D]/15 border border-[#C59B6D]/40">
              <Sparkles className="w-3.5 h-3.5 text-[#D8B48A]" />
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D8B48A]">
                Live Architectural Motion Gallery • {MASTER_CATALOGUE_ITEMS.length} Verified Installations
              </span>
            </div>

            <h2
              id="gsap-showcase-heading"
              className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF7F2] leading-[1.08]"
            >
              Craftsmanship in Motion.{' '}
              <span className="italic font-medium text-[#D8B48A]">
                Explore Our Master Catalogue.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#FAF7F2]/70 leading-relaxed">
              Hover or click any installation below to inspect joinery details, or open our full{' '}
              <strong className="text-[#FAF7F2]">
                {MASTER_CATALOGUE_ITEMS.length}-piece Master Joinery &amp; Shopfitting Catalogue
              </strong>{' '}
              featuring every reception desk, kitchen, bar, cinema counter, locker wall, and bespoke cabinet.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleManualPause}
              aria-label={isPaused ? 'Resume motion gallery' : 'Pause motion gallery'}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-white/15 text-xs font-mono-tech font-bold uppercase tracking-[0.12em] text-[#FAF7F2] transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-[#D8B48A]" />
                  <span>Resume Motion</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#D8B48A]" />
                  <span>Pause Motion</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenCataloguePage()}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#C59B6D] to-[#D8B48A] hover:from-[#D8B48A] hover:to-[#C59B6D] text-[#0D0D0F] text-xs font-extrabold uppercase tracking-[0.14em] shadow-xl transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Open Full Catalogue ({MASTER_CATALOGUE_ITEMS.length} Photos)</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Dual-Rail GSAP Kinetic Filmstrips */}
      <div
        className="space-y-5 select-none"
        onMouseEnter={() => {
          if (!isPaused) syncPlayState(true);
        }}
        onMouseLeave={() => {
          if (!isPaused) syncPlayState(false);
        }}
      >
        {/* Top GSAP Rail (Glides Left) */}
        <div className="relative w-full overflow-hidden">
          <div ref={topTrackRef} className="flex w-max gap-5 px-2.5 will-change-transform">
            {topLoop.map((item, idx) => (
              <article
                key={`top-${item.id}-${idx}`}
                onClick={() => onInspectCatalogueItem(item)}
                className="group relative w-[300px] sm:w-[370px] h-[230px] sm:h-[265px] rounded-2xl overflow-hidden bg-[#16181D] border border-white/12 hover:border-[#C59B6D] transition-all duration-300 shrink-0 cursor-pointer shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-[#C59B6D]/45 font-mono-tech text-[11px] font-bold text-[#D8B48A]">
                    {item.code}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-[#FAF7F2]/85">
                    {item.category.replace(' Projects', '')}
                  </span>
                </div>

                <div className="absolute bottom-3.5 left-4 right-4">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FAF7F2] leading-snug line-clamp-2 group-hover:text-[#D8B48A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-mono-tech text-[#FAF7F2]/65 mt-1 truncate">
                    {item.materials.join(' • ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom GSAP Rail (Glides Right) */}
        <div className="relative w-full overflow-hidden">
          <div ref={bottomTrackRef} className="flex w-max gap-5 px-2.5 will-change-transform">
            {bottomLoop.map((item, idx) => (
              <article
                key={`bottom-${item.id}-${idx}`}
                onClick={() => onInspectCatalogueItem(item)}
                className="group relative w-[300px] sm:w-[370px] h-[230px] sm:h-[265px] rounded-2xl overflow-hidden bg-[#16181D] border border-white/12 hover:border-[#C59B6D] transition-all duration-300 shrink-0 cursor-pointer shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-[#C59B6D]/45 font-mono-tech text-[11px] font-bold text-[#D8B48A]">
                    {item.code}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-[#FAF7F2]/85">
                    {item.category.replace(' Projects', '')}
                  </span>
                </div>

                <div className="absolute bottom-3.5 left-4 right-4">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FAF7F2] leading-snug line-clamp-2 group-hover:text-[#D8B48A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-mono-tech text-[#FAF7F2]/65 mt-1 truncate">
                    {item.materials.join(' • ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Category Jump Bar into Full Catalogue Page */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="p-5 sm:p-6 rounded-2xl bg-[#15161A] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Layers className="w-5 h-5 text-[#C59B6D] shrink-0" />
            <span className="text-xs sm:text-sm text-[#FAF7F2]/85">
              Jump directly to a division inside our{' '}
              <strong className="text-[#D8B48A]">93-Photo Master Catalogue Page</strong>:
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {(
              [
                'Reception Areas',
                'Hospitality Projects',
                'Shopping Centre Projects',
                'Retail Installations',
                'Residential Projects',
                'Custom Cabinetry',
              ] as CatalogueItem['category'][]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onOpenCataloguePage(cat)}
                className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-[#C59B6D] text-[#FAF7F2]/85 hover:text-[#0D0D0F] border border-white/12 hover:border-[#C59B6D] text-[11px] font-semibold transition-all cursor-pointer"
              >
                {cat.replace(' Projects', '')}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
