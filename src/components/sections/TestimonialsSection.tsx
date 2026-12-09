'use client';

import React from 'react';
import { Quote, Info } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 'test-hospitality',
    sector: 'Hospitality & Dining Sector',
    quotePlaceholder:
      '[Verified Client Testimonial Placeholder — Insert approved feedback from hotel general manager or restaurant operator regarding custom reception / bar / banquette installation quality and phased scheduling.]',
    clientPlaceholder: '[Client Name & Role Placeholder]',
    venuePlaceholder: '[Hotel / Restaurant Name & Suburb Placeholder]',
  },
  {
    id: 'test-commercial',
    sector: 'Commercial & Retail Shopfitting',
    quotePlaceholder:
      '[Verified Client Testimonial Placeholder — Insert approved feedback from commercial property manager, corporate tenant, or retail store owner regarding shopfitting precision and turnaround.]',
    clientPlaceholder: '[Client Name & Role Placeholder]',
    venuePlaceholder: '[Commercial Property / Retail Venue Placeholder]',
  },
  {
    id: 'test-residential',
    sector: 'Residential Kitchens & Cabinetry',
    quotePlaceholder:
      '[Verified Client Testimonial Placeholder — Insert approved feedback from homeowner or residential developer regarding kitchen cabinetry, waterfall stone countertops, and wardrobe joinery.]',
    clientPlaceholder: '[Homeowner / Architect Name Placeholder]',
    venuePlaceholder: '[Residential Suburb / Estate Placeholder]',
  },
];

/**
 * CLIENT TESTIMONIALS SECTION
 * Strictly follows Prompt Section 8 governance: never invent client names, quotes, or project ownership;
 * provide clean, clearly identifiable placeholders ready for verified client sign-offs.
 */
export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-20 sm:py-26 bg-ivory-200 border-b border-ivory-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          badge="Client Feedback"
          title="Trusted by Hospitality, Commercial &"
          highlightedTitle="Residential Clients."
          description="Dedicated client reference slots reserved for verified sign-off statements across our core operating sectors."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIAL_PLACEHOLDERS.map((item) => (
            <article
              key={item.id}
              className="p-7 bg-white border border-dashed border-bronze-400 rounded-sm flex flex-col justify-between space-y-5 float-card-shadow"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-bronze-600">
                    {item.sector}
                  </span>
                  <Quote className="w-5 h-5 text-bronze-400" />
                </div>

                <p className="text-sm text-charcoal-700 italic leading-relaxed">
                  {item.quotePlaceholder}
                </p>
              </div>

              <div className="pt-4 border-t border-ivory-200 text-xs">
                <p className="font-bold text-charcoal-950">{item.clientPlaceholder}</p>
                <p className="text-charcoal-500 font-mono text-[11px] mt-0.5">
                  {item.venuePlaceholder}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-charcoal-600 font-mono">
          <Info className="w-3.5 h-3.5 text-bronze-600 shrink-0" />
          <span>
            Editorial Governance: Structured placeholders displayed until written client testimonial publication sign-off is supplied.
          </span>
        </div>
      </div>
    </section>
  );
}
