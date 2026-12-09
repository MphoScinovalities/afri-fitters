'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_DATA } from '@/data/afriFittersData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CinematicImageReveal } from '@/components/ui/CinematicImageReveal';
import { Button } from '@/components/ui/Button';
import { useQuoteModal } from '@/components/layout/PageShell';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * FEATURED SERVICES SECTION
 * Uses CinematicImageReveal (GSAP Dual-Curtain Wipe) with ZERO writing overlaid on any photograph.
 */
export function ServicesSection() {
  const { openQuoteModal } = useQuoteModal();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !gridRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.gsap-service-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 86%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 sm:py-28 bg-ivory-200 border-b border-ivory-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            badge="Specialist Capabilities"
            title="Six Carpentry & Interior-Fitting"
            highlightedTitle="Divisions."
            description="Every counter, storage wall, and commercial interior is precision-measured, fabricated in our Lyndhurst workshop, and installed by dedicated fitting teams."
            className="mb-0"
          />

          <div className="shrink-0">
            <Button variant="dark" size="md" withArrow href="/services">
              Full Service Specifications
            </Button>
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES_DATA.map((service, idx) => (
            <article
              key={service.id}
              className="gsap-service-card bg-white border border-ivory-300 hover:border-bronze-500 rounded-sm overflow-hidden flex flex-col justify-between float-card-shadow transition-colors duration-300"
            >
              {/* Pure Unobstructed Photograph — ZERO writing, badges, or scrims on image */}
              <CinematicImageReveal
                src={service.image}
                alt={service.title}
                aspectRatio="editorial"
                wipeDirection={idx % 2 === 0 ? 'up' : 'left'}
                className="border-0 border-b border-ivory-300 rounded-none"
              />

              {/* Structured Metadata & Actions Strictly Below the Photograph */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-ivory-200 pb-2.5">
                    <span className="font-mono text-xs font-bold tracking-widest uppercase text-bronze-600">
                      Division {service.number}
                    </span>
                    <span className="font-mono text-[11px] text-charcoal-500">
                      Custom Fabricated
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-charcoal-950 leading-snug">
                    <Link
                      href={`/services#${service.id}`}
                      className="hover:text-bronze-600 transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-charcoal-700 leading-relaxed">
                    {service.tagline}
                  </p>

                  <ul className="pt-2 space-y-1.5 border-t border-ivory-200">
                    {service.deliverables.slice(0, 5).map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs sm:text-[13px] text-charcoal-800 font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-bronze-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="pt-2 text-xs text-charcoal-600">
                    <strong className="font-mono uppercase tracking-wider text-charcoal-900">
                      Applications:
                    </strong>{' '}
                    {service.bestFor}
                  </p>
                </div>

                <div className="pt-4 border-t border-ivory-200 flex items-center justify-between gap-3">
                  <Link
                    href={`/services#${service.id}`}
                    className="text-xs font-mono font-bold uppercase tracking-wider text-charcoal-800 hover:text-bronze-600 transition-colors"
                  >
                    Service Details
                  </Link>

                  <button
                    type="button"
                    onClick={() => openQuoteModal(service.title, null)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-bronze-100 hover:bg-bronze-400 text-bronze-700 hover:text-charcoal-950 border border-bronze-400 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
