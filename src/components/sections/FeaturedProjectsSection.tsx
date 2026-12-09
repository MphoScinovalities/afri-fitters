'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useQuoteModal } from '@/components/layout/PageShell';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EXHIBITION_PLATES = [
  {
    number: '01',
    code: 'CAT-039',
    category: 'Reception Areas',
    title: 'Split-Level Curved Fluted Oak & Quartz Reception Workstation',
    image: '/images/featured/featured-curved-fluted-desk.webp',
    materials: 'Solid Oak Vertical Slats • Veined Quartz Riser • Concealed Cable Tray',
    summary:
      'Ergonomic front-of-house reception counter combining tight-radius fluted hardwood joinery with a mitered stone transaction counter and lockable under-desk storage.',
  },
  {
    number: '02',
    code: 'CAT-049',
    category: 'Hospitality Projects',
    title: 'Curved Restaurant Banquettes & Diagonal Timber Feature Walls',
    image: '/images/featured/featured-hospitality-banquettes.webp',
    materials: 'Hardwood Booth Subframes • Contract Upholstery • Diagonal Wall Battens',
    summary:
      'Full-floor dining installation integrating custom curved booth seating, ceiling latticework, and acoustic diagonal timber wall panelling.',
  },
  {
    number: '03',
    code: 'CAT-030',
    category: 'Custom Cabinetry',
    title: 'Faceted Acoustic Boardroom Media Wall & Beverage Credenza',
    image: '/images/featured/featured-boardroom-wall.webp',
    materials: 'Geometric Bevelled Acoustic Panels • Flush Screen Recess • Matte Credenza',
    summary:
      'Executive conference wall engineered with precision bevelled acoustic panels, flush display integration, and coordinated storage cabinetry.',
  },
  {
    number: '04',
    code: 'CAT-080',
    category: 'Reception Areas',
    title: 'Dark Walnut Corporate Front Desk & Six-Bay Glass Wall Vitrines',
    image: '/images/portfolio/rec-glass-display-lobby.webp',
    materials: 'Dark Walnut Architectural Veneer • Honed Stone Cap • Tempered Glass',
    summary:
      'Tailored lobby suite pairing a full-span walnut reception counter with wall-mounted six-door framed glass display cabinetry.',
  },
  {
    number: '05',
    code: 'CAT-064',
    category: 'Retail Installations',
    title: 'Refrigerated Glass Vitrine & Diagonal Bleached-Oak Counter',
    image: '/images/portfolio/retail-gelato-vitrine.webp',
    materials: 'Bleached-Oak Feature Cladding • Solid Surface Top • Display Housing',
    summary:
      'Commercial retail storefront counter seamlessly housing a curved refrigerated showcase alongside point-of-sale and rear preparation joinery.',
  },
  {
    number: '06',
    code: 'CAT-074',
    category: 'Commercial Joinery',
    title: 'Three-Tier Numbered Timber Lockers & Cantilevered Bench',
    image: '/images/portfolio/cab-commercial-lockers.webp',
    materials: 'Structural Strand Timber • Laser-Cut Number Plates • Hardwood Bench',
    summary:
      'High-durability commercial locker room installation with precision-aligned numbered doors and cantilevered slatted changing benches.',
  },
];

/**
 * CINEMATIC GSAP ANIMATION #7:
 * ScrollTrigger Pinned Horizontal Architectural Exhibition (Desktop) + Responsive Stagger Grid (Mobile/Tablet).
 * STRICT RULE: ZERO WRITING OVERLAID ON ANY PICTURE!
 */
export function FeaturedProjectsSection() {
  const { openQuoteModal } = useQuoteModal();
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activeSlideNum, setActiveSlideNum] = useState(1);

  useEffect(() => {
    if (typeof window === 'undefined' || !pinWrapRef.current || !trackRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current!;
      const wrap = pinWrapRef.current!;
      const getScrollAmount = () => Math.max(0, track.scrollWidth - wrap.clientWidth);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 78px',
          end: () => `+=${Math.max(1200, getScrollAmount())}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              EXHIBITION_PLATES.length,
              Math.max(1, Math.round(self.progress * (EXHIBITION_PLATES.length - 1)) + 1)
            );
            setActiveSlideNum(idx);
            if (barRef.current) {
              gsap.set(barRef.current, { scaleX: Math.max(0.08, self.progress) });
            }
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="bg-ivory-100 border-b border-ivory-300"
    >
      <div ref={pinWrapRef} className="py-16 sm:py-20 lg:py-14 overflow-hidden bg-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            badge="Featured Installations"
            title="Selected Carpentry & Fit-Out"
            highlightedTitle="Exhibition."
            description="Scroll through our signature reception counters, hospitality banquettes, boardroom joinery, and commercial shopfitting showcases."
            className="mb-0"
          />

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-white border border-ivory-300 rounded-sm">
              <span className="font-mono text-xs font-bold text-bronze-600">
                0{activeSlideNum} / 0{EXHIBITION_PLATES.length}
              </span>
              <div className="w-24 h-[3px] bg-ivory-200 overflow-hidden">
                <div
                  ref={barRef}
                  className="h-full w-full bg-bronze-500 origin-left scale-x-[0.16]"
                />
              </div>
            </div>

            <Button variant="dark" size="sm" withArrow href="/projects">
              View All Projects
            </Button>
          </div>
        </div>

        {/* Horizontal Exhibition Rail on Desktop, Stacked Grid on Mobile/Tablet */}
        <div className="px-4 sm:px-6 lg:px-8">
          <div
            ref={trackRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:w-max gap-6 lg:gap-8 will-change-transform"
          >
            {EXHIBITION_PLATES.map((plate) => (
              <article
                key={plate.code}
                className="lg:w-[680px] xl:w-[740px] bg-white border border-ivory-300 hover:border-bronze-500 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 float-card-shadow transition-colors shrink-0"
              >
                {/* Left 7 Cols: 100% Pure Unobstructed Photograph — ZERO Writing on Picture! */}
                <div className="lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[370px] overflow-hidden bg-ivory-200 border-b lg:border-b-0 lg:border-r border-ivory-300">
                  <img
                    src={plate.image}
                    alt={plate.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Right 5 Cols: Architectural Spec Sheet (Outside Picture!) */}
                <div className="lg:col-span-5 p-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono border-b border-ivory-200 pb-2.5">
                      <span className="font-bold text-bronze-600">
                        PLATE {plate.number}
                      </span>
                      <span className="text-charcoal-500">{plate.code}</span>
                    </div>

                    <span className="block font-mono text-[11px] uppercase tracking-wider text-charcoal-500 font-semibold">
                      {plate.category}
                    </span>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-charcoal-950 leading-snug">
                      {plate.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                      {plate.summary}
                    </p>

                    <div className="pt-2 border-t border-ivory-200 text-xs text-charcoal-600">
                      <strong className="font-mono uppercase text-[10.5px] tracking-wider text-charcoal-900 block mb-0.5">
                        Material Specification
                      </strong>
                      {plate.materials}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal(plate.category, {
                        id: plate.code,
                        name: plate.title,
                      })
                    }
                    className="w-full py-2.5 px-4 rounded-sm bg-ivory-100 hover:bg-bronze-400 text-charcoal-950 border border-ivory-300 hover:border-bronze-500 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Request Similar Fit-Out</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
