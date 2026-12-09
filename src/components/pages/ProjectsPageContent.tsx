'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, ArrowRight, BookOpen } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';
import { StaggerTextReveal } from '@/components/ui/StaggerTextReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CinematicImageReveal } from '@/components/ui/CinematicImageReveal';
import { Button } from '@/components/ui/Button';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { ContactSection } from '@/components/sections/ContactSection';

const PROGRESSION_PAIRS = [
  {
    id: 'prog-corporate-pause',
    title: 'Corporate Pause-Area & Appliance Joinery Progression',
    category: 'Custom Cabinetry',
    stageOneImage: '/images/catalogue/cat-016.webp',
    stageOneCaption: 'Stage 01 — Initial Carcass, Drawer Bank & Oak Pelmet Fitting',
    stageTwoImage: '/images/catalogue/cat-015.webp',
    stageTwoCaption: 'Stage 02 — Completed Commissioned Appliance & Under-LED Station',
    notes:
      'Demonstrating precision carcass alignment during initial site installation through to full appliance integration, splashback finishing, and concealed task lighting.',
  },
  {
    id: 'prog-residential-kitchen',
    title: 'Walnut, Frosted-Glass & Waterfall Quartz Kitchen Progression',
    category: 'Residential Carpentry',
    stageOneImage: '/images/catalogue/cat-003.webp',
    stageOneCaption: 'Stage 01 — Structural Walnut & Waterfall Quartz Peninsula Installation',
    stageTwoImage: '/images/catalogue/cat-010.webp',
    stageTwoCaption: 'Stage 02 — Completed Designer Kitchen with Floating Hardwood Shelving',
    notes:
      'From bare peninsula and tall cabinet carcass scribing to completed tiled splashbacks, floating timber shelves, and integrated range hood joinery.',
  },
];

export function ProjectsPageContent() {
  return (
    <PageShell>
      {/* 1. Editorial Header */}
      <section className="pt-10 sm:pt-14 pb-16 bg-ivory-100 border-b border-ivory-300 architectural-grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-charcoal-500 mb-6">
            <Link href="/" className="hover:text-bronze-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
            <span className="text-bronze-600 uppercase tracking-wider">
              Projects &amp; Portfolio
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-5">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-bronze-600 font-bold block">
                Digital Showroom &amp; Fit-Out Portfolio
              </span>

              <StaggerTextReveal
                as="h1"
                immediate
                className="text-4xl sm:text-5xl xl:text-[3.55rem] leading-[1.06] font-display font-bold text-charcoal-950 tracking-tight"
                lines={[
                  'Projects, Installations &',
                  <>
                    Completed{' '}
                    <span className="italic font-semibold text-bronze-600">
                      Craftsmanship.
                    </span>
                  </>,
                ]}
              />

              <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed">
                Inspect curated hospitality, commercial shopfitting, reception desk, retail, and residential joinery installations—or open our full 93-photograph Master Catalogue.
              </p>
            </div>

            <div className="shrink-0">
              <Button
                variant="primary"
                size="md"
                withArrow
                href="/catalogue"
                icon={<BookOpen className="w-4 h-4" />}
              >
                Open All 93 Catalogue Photos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Fit-Out Stage Progression (Before Handover / Fabrication Stage -> Completed Installation) — Zero Writing on Pictures */}
      <section className="py-18 sm:py-24 bg-ivory-200 border-b border-ivory-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Installation Progression"
            title="From Structural Carcass Fitting to"
            highlightedTitle="Completed Handover."
            description="Side-by-side site progression plates illustrating initial joinery installation through to final commissioned completion."
          />

          <div className="space-y-10">
            {PROGRESSION_PAIRS.map((pair) => (
              <div
                key={pair.id}
                className="p-6 sm:p-8 bg-white border border-ivory-300 rounded-sm shadow-architectural space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-ivory-200">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider font-bold text-bronze-600">
                      {pair.category}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-charcoal-950">
                      {pair.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-charcoal-500">
                    <span>Initial Fit</span>
                    <ArrowRight className="w-3.5 h-3.5 text-bronze-600" />
                    <span className="text-charcoal-950 font-bold">Commissioned Space</span>
                  </span>
                </div>

                {/* Dual Pure Unobstructed Photographs — Zero Text Overlaid on Images */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <CinematicImageReveal
                      src={pair.stageOneImage}
                      alt={pair.stageOneCaption}
                      aspectRatio="wide"
                    />
                    <p className="font-mono text-xs font-bold text-charcoal-700">
                      {pair.stageOneCaption}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <CinematicImageReveal
                      src={pair.stageTwoImage}
                      alt={pair.stageTwoCaption}
                      aspectRatio="wide"
                      wipeDirection="left"
                    />
                    <p className="font-mono text-xs font-bold text-bronze-700">
                      {pair.stageTwoCaption}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-charcoal-700 leading-relaxed pt-2 border-t border-ivory-200">
                  {pair.notes}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Full 24-Project Filterable Portfolio */}
      <PortfolioSection />

      {/* 4. Contact CTA */}
      <ContactSection />
    </PageShell>
  );
}
