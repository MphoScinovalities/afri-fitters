'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Check, X } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '@/data/afriFittersData';
import { SectionHeading } from '@/components/ui/SectionHeading';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const COMPARISON_ROWS = [
  {
    aspect: 'Accountability & Management',
    fragmented: 'Separate carpenter, stone supplier, glass fitter, and electrician with split responsibility.',
    afriFitters: 'Single coordinated AfriFitters project lead overseeing carcass, stone, glass, and LED integration.',
  },
  {
    aspect: 'Fabrication Accuracy',
    fragmented: 'Excessive raw cutting on site creating dust, noise, and inconsistent tolerances.',
    afriFitters: 'Precision off-site cutting, edge-banding, and trial assembly in our Lyndhurst workshop.',
  },
  {
    aspect: 'Operational Disruption',
    fragmented: 'Unplanned daytime downtime disrupting hotel guests, retail shoppers, or office teams.',
    afriFitters: 'Scheduled & phased installation windows coordinated around venue trading hours.',
  },
];

export function WhyChooseSection() {
  const wrapRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !wrapRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = wrapRef.current?.querySelectorAll('.gsap-why-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wrapRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-choose"
      ref={wrapRef}
      aria-labelledby="why-choose-heading"
      className="py-20 sm:py-28 bg-ivory-200 border-b border-ivory-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Choose AfriFitters"
          title="Engineered for Reliability."
          highlightedTitle="Finished with Precision."
          description="We combine workshop accuracy, commercial-grade substrates, and disciplined site installation across residential, hospitality, and retail projects."
        />

        {/* 6 Core Differentiator Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.number}
              className="gsap-why-card p-7 bg-white border border-ivory-300 hover:border-bronze-500 rounded-sm float-card-shadow transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-ivory-200">
                  <span className="font-mono text-xs font-bold tracking-widest text-bronze-600">
                    STANDARD {item.number}
                  </span>
                  <span className="w-8 h-[1.5px] bg-bronze-400" />
                </div>

                <h3 className="font-display text-2xl font-bold text-charcoal-950">
                  {item.title}
                </h3>

                <p className="text-sm text-charcoal-700 mt-2.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Strategic Comparison Matrix (AfriSMME Hub Standard) */}
        <div className="mt-14 bg-white border border-ivory-300 rounded-sm overflow-hidden shadow-architectural">
          <div className="px-6 py-4 bg-charcoal-950 text-ivory-50 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-bronze-300 font-bold">
              <ShieldCheck className="w-4 h-4 text-bronze-400" />
              <span>The Coordinated Fit-Out Difference</span>
            </div>
            <span className="text-xs text-ivory-300/75">
              AfriSMME Hub Operational Governance
            </span>
          </div>

          <div className="divide-y divide-ivory-200">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.aspect}
                className="grid grid-cols-1 lg:grid-cols-12 p-5 sm:p-6 gap-4 items-center"
              >
                <div className="lg:col-span-3 font-display text-lg sm:text-xl font-bold text-charcoal-950">
                  {row.aspect}
                </div>
                <div className="lg:col-span-4 flex items-start gap-2.5 text-xs sm:text-sm text-charcoal-600">
                  <X className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                  <span>{row.fragmented}</span>
                </div>
                <div className="lg:col-span-5 flex items-start gap-2.5 text-xs sm:text-sm text-charcoal-950 font-medium bg-bronze-50 p-3.5 rounded-sm border border-bronze-300">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{row.afriFitters}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
