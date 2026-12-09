'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { useQuoteModal } from '@/components/layout/PageShell';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * CINEMATIC GSAP ANIMATION #5:
 * Multi-Plane Opposing Scroll-Scrubbed Architectural Parallax Composition.
 * STRICT RULE: ZERO WRITING ON EITHER PHOTOGRAPH.
 */
export function AboutSection() {
  const { openQuoteModal } = useQuoteModal();
  const sectionRef = useRef<HTMLElement>(null);
  const primaryPlateRef = useRef<HTMLDivElement>(null);
  const secondaryPlateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (primaryPlateRef.current) {
        gsap.fromTo(
          primaryPlateRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      }

      if (secondaryPlateRef.current) {
        gsap.fromTo(
          secondaryPlateRef.current,
          { yPercent: 8 },
          {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about-intro"
      ref={sectionRef}
      aria-labelledby="about-intro-heading"
      className="py-20 sm:py-28 bg-ivory-100 border-b border-ivory-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left 6 Columns: Dual-Plane Parallax Pure Photography (Zero Writing on Pictures!) */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-start">
            <div ref={primaryPlateRef} className="col-span-7 will-change-transform">
              <div className="bg-white p-2 border border-ivory-300 rounded-sm shadow-architectural">
                <div className="aspect-[3/4] overflow-hidden bg-ivory-200">
                  <img
                    src="/images/about/about-atrium-bar.webp"
                    alt="Double-volume slatted timber ceiling baffle and solid hardwood bar counter"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-2 px-1 text-[11px] font-mono text-charcoal-600">
                  Slatted Ceiling Bulkhead &amp; Solid Timber Bar
                </div>
              </div>
            </div>

            <div ref={secondaryPlateRef} className="col-span-5 mt-12 sm:mt-16 will-change-transform">
              <div className="bg-white p-2 border border-ivory-300 rounded-sm shadow-architectural">
                <div className="aspect-[3/4] overflow-hidden bg-ivory-200">
                  <img
                    src="/images/about/about-fluted-planter.webp"
                    alt="Custom fluted oak and blackened steel planter divider"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-2 px-1 text-[11px] font-mono text-charcoal-600">
                  Fluted Oak &amp; Steel Spatial Divider
                </div>
              </div>
            </div>
          </div>

          {/* Right 6 Columns: Company Introduction */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              badge="Company Introduction"
              title="Built for Functional Performance &"
              highlightedTitle="Architectural Permanence."
              description="Operating from our Lyndhurst, Johannesburg workshop as part of the AfriSMME Hub commercial ecosystem, AfriFitters bridges refined architectural millwork with disciplined commercial project execution."
              className="mb-2"
            />

            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              From high-traffic shopping centre counters, hotel lobbies, and corporate reception suites to bespoke residential kitchens and walk-in wardrobes, we engineer joinery around real-world ergonomics, durable substrates, concealed cable management, and clean finishes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {[
                'Workshop pre-assembly & dimensional checks',
                'Solid hardwoods, veneers & engineered stone',
                'Integrated LED channels & POS cutouts',
                'Phased fitting around venue operating hours',
              ].map((point) => (
                <div
                  key={point}
                  className="p-3.5 bg-white border border-ivory-300 rounded-sm flex items-start gap-2.5 text-xs sm:text-sm font-medium text-charcoal-900"
                >
                  <CheckCircle2 className="w-4 h-4 text-bronze-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <Button variant="dark" size="md" withArrow href="/about">
                Read About AfriFitters
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={() => openQuoteModal(null, null)}
              >
                Book Site Assessment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
