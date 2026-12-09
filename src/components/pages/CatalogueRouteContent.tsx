'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';
import { StaggerTextReveal } from '@/components/ui/StaggerTextReveal';
import { CataloguePage } from '@/components/catalogue/CataloguePage';
import { MASTER_CATALOGUE_ITEMS } from '@/data/catalogueData';

function CatalogueWithQuery() {
  const searchParams = useSearchParams();
  const code = searchParams?.get('code') || null;
  return <CataloguePage initialCode={code} />;
}

export function CatalogueRouteContent() {
  return (
    <PageShell>
      {/* Editorial Catalogue Header */}
      <section className="pt-10 sm:pt-14 pb-12 bg-ivory-100 border-b border-ivory-300 architectural-grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-charcoal-500 mb-6">
            <Link href="/" className="hover:text-bronze-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
            <span className="text-bronze-600 uppercase tracking-wider">
              Master Product &amp; Photo Catalogue
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-bronze-600 font-bold block">
                Complete {MASTER_CATALOGUE_ITEMS.length}-Piece Photographic Index
              </span>

              <StaggerTextReveal
                as="h1"
                immediate
                className="text-4xl sm:text-5xl xl:text-[3.55rem] leading-[1.06] font-display font-bold text-charcoal-950 tracking-tight"
                lines={[
                  'Master Joinery &',
                  <>
                    Shopfitting{' '}
                    <span className="italic font-semibold text-bronze-600">
                      Catalogue.
                    </span>
                  </>,
                ]}
              />

              <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed max-w-3xl">
                Every photograph in our 93-piece archive is presented free of overlaid writing for clear architectural inspection. Filter by division, switch to the QS Index view, or shortlist multiple catalogue codes for a consolidated quotation.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-3">
              <div className="p-4 bg-white border border-ivory-300 rounded-sm text-center">
                <div className="font-display text-3xl font-bold text-bronze-700">
                  {MASTER_CATALOGUE_ITEMS.length}
                </div>
                <div className="text-[11px] font-mono uppercase text-charcoal-600">
                  Plates
                </div>
              </div>
              <div className="p-4 bg-white border border-ivory-300 rounded-sm text-center">
                <div className="font-display text-3xl font-bold text-charcoal-950">
                  6
                </div>
                <div className="text-[11px] font-mono uppercase text-charcoal-600">
                  Divisions
                </div>
              </div>
              <div className="p-4 bg-white border border-ivory-300 rounded-sm text-center">
                <div className="font-display text-3xl font-bold text-charcoal-950">
                  100%
                </div>
                <div className="text-[11px] font-mono uppercase text-charcoal-600">
                  Custom
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<CataloguePage />}>
        <CatalogueWithQuery />
      </Suspense>
    </PageShell>
  );
}
