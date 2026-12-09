'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const FIVE_STEP_METHODOLOGY = [
  {
    step: '01',
    title: 'Site Measure & Assessment',
    description:
      'On-site laser measurement, operational workflow review, electrical/plumbing check, and spatial diagnostic.',
  },
  {
    step: '02',
    title: 'Specification & Quotation',
    description:
      'Selection of timber veneers, commercial boards, stone worktops, hardware, LED channels, and itemized BOQ costing.',
  },
  {
    step: '03',
    title: 'Workshop Fabrication',
    description:
      'Controlled cutting, edge-banding, CNC routing, and pre-assembly inspection at our Lyndhurst, Johannesburg workshop.',
  },
  {
    step: '04',
    title: 'Phased Site Installation',
    description:
      'Clean mechanical fixing, scribing, levelling, and lighting integration coordinated around your operating schedule.',
  },
  {
    step: '05',
    title: 'Handover & Ongoing Care',
    description:
      'Final alignment verification, hardware calibration, snag-free sign-off, and optional preventative joinery maintenance.',
  },
];

/**
 * CINEMATIC GSAP ANIMATION #8:
 * Scroll-Scrubbed Blueprint Vector Line Draw & Sequential Step Illumination
 */
export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.5,
            },
          }
        );
      }

      const steps = sectionRef.current?.querySelectorAll('.gsap-process-step');
      if (steps && steps.length > 0) {
        gsap.fromTo(
          steps,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="py-20 sm:py-28 bg-ivory-100 border-b border-ivory-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          badge="Our Process"
          title="One Assessment."
          highlightedTitle="One Coordinated Fit-Out."
          description="Every AfriFitters commission follows our structured five-stage engineering and installation protocol."
        />

        {/* Scroll-Scrubbed Blueprint Connector Line (Desktop) */}
        <div className="hidden lg:block relative h-[3px] bg-ivory-300 mb-6 mx-8 overflow-hidden">
          <div
            ref={lineFillRef}
            className="absolute inset-0 bg-bronze-500 origin-left will-change-transform"
          />
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FIVE_STEP_METHODOLOGY.map((item) => (
            <li
              key={item.step}
              className="gsap-process-step bg-white p-6 rounded-sm border border-ivory-300 hover:border-bronze-500 float-card-shadow transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-ivory-200">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-bronze-600 group-hover:text-charcoal-950 transition-colors">
                    {item.step}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-bronze-400 group-hover:scale-125 transition-transform" />
                </div>
                <h3 className="font-display text-xl font-bold text-charcoal-950 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 p-4 bg-ivory-200 border border-ivory-300 rounded-sm flex items-center justify-center gap-3 text-xs sm:text-sm text-charcoal-800 text-center">
          <Clock className="w-4 h-4 text-bronze-600 shrink-0" />
          <span>
            <strong className="text-charcoal-950">
              Coordinated daytime &amp; scheduled installation windows:
            </strong>{' '}
            Off-site fabrication minimizes on-site noise, dust, and downtime for active venues and homes.
          </span>
        </div>
      </div>
    </section>
  );
}
