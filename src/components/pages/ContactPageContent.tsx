'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, MapPin } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';
import { StaggerTextReveal } from '@/components/ui/StaggerTextReveal';
import { ContactSection } from '@/components/sections/ContactSection';

const REGIONS_SERVED = [
  {
    hub: 'Johannesburg & Central Gauteng',
    areas: 'Lyndhurst Workshop HQ, Sandton, Rosebank, Melrose, Randburg, Fourways, Midrand & Waterfall.',
  },
  {
    hub: 'Ekurhuleni & East Rand',
    areas: 'Bedfordview, Edenvale, Kempton Park, OR Tambo Commercial Corridor, Boksburg & Germiston.',
  },
  {
    hub: 'Tshwane (Pretoria)',
    areas: 'Menlyn, Brooklyn, Centurion, Hatfield, Silver Lakes & Corporate Parks.',
  },
  {
    hub: 'Regional Hospitality & Commercial Projects',
    areas: 'Phased workshop fabrication in Johannesburg with coordinated transport and fitting teams across South Africa.',
  },
];

export function ContactPageContent() {
  return (
    <PageShell>
      {/* Editorial Contact Header */}
      <section className="pt-10 sm:pt-14 pb-12 bg-ivory-100 border-b border-ivory-300 architectural-grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-charcoal-500 mb-6">
            <Link href="/" className="hover:text-bronze-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
            <span className="text-bronze-600 uppercase tracking-wider">Contact Us</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-bronze-600 font-bold block">
              77 Wilmington Crescent, Lyndhurst, Johannesburg
            </span>

            <StaggerTextReveal
              as="h1"
              immediate
              className="text-4xl sm:text-5xl xl:text-[3.55rem] leading-[1.06] font-display font-bold text-charcoal-950 tracking-tight"
              lines={[
                'Speak With Our',
                <>
                  Estimating &amp;{' '}
                  <span className="italic font-semibold text-bronze-600">
                    Workshop Team.
                  </span>
                </>,
              ]}
            />

            <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed">
              Request a site measurement, submit architectural drawings for costing, or connect directly via telephone, email, or WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Channels */}
      <ContactSection />

      {/* Operational Footprint */}
      <section className="py-18 sm:py-22 bg-ivory-200 border-t border-ivory-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal-950 mb-8">
            Service Coverage &amp; Installation Dispatch
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REGIONS_SERVED.map((reg) => (
              <div
                key={reg.hub}
                className="p-6 bg-white border border-ivory-300 rounded-sm space-y-2 float-card-shadow"
              >
                <div className="flex items-center gap-2 text-bronze-600 font-mono text-xs font-bold uppercase">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Active Hub</span>
                </div>
                <h3 className="font-display text-xl font-bold text-charcoal-950">
                  {reg.hub}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                  {reg.areas}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
