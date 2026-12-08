import React from 'react';
import { Building2, ArrowRight } from 'lucide-react';
import { INDUSTRIES_SERVED } from '../../data/afriFittersData';

interface IndustriesSectionProps {
  onOpenQuote: (sectorName: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onOpenQuote }) => {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="py-20 sm:py-28 bg-[#FAF7F2] text-[#141416] border-t border-[#E4DDD0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141416]/6 border border-[#141416]/15 text-xs font-mono-tech font-semibold uppercase tracking-[0.18em] text-[#684326]">
            <Building2 className="w-3.5 h-3.5 text-[#9B6B43]" />
            <span>Commercial, Hospitality &amp; Residential Sectors</span>
          </div>

          <h2
            id="industries-heading"
            className="font-display text-3xl sm:text-5xl font-semibold text-[#141416] leading-[1.08]"
          >
            Industries We{' '}
            <span className="italic font-medium text-[#8B5E3C]">Outfit &amp; Transform.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#544E46] leading-relaxed max-w-2xl mx-auto">
            From high-traffic shopping centres, cinema concourses, and luxury hotels to corporate headquarters and private residences across Gauteng.
          </p>
        </div>

        {/* Visual Cards Grid (75-80% Photography, 20-25% Concise Specs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES_SERVED.map((industry) => (
            <article
              key={industry.id}
              onClick={() => onOpenQuote(`Sector Fit-Out: ${industry.name}`)}
              className="group bg-white rounded-2xl border border-[#E2D9C8] hover:border-[#9B6B43] overflow-hidden shadow-xs hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer"
            >
              {/* Dominant High-Definition Photograph */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#141416]">
                <img
                  src={industry.image}
                  alt={industry.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/90 via-[#0D0D0F]/30 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[10.5px] font-mono-tech font-semibold bg-[#0D0D0F]/80 backdrop-blur-md text-[#C59B6D] border border-white/15">
                    {industry.subtitle}
                  </span>
                </div>

                <div className="absolute bottom-4 left-5 right-5 text-[#FAF7F2]">
                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold leading-tight">
                    {industry.name}
                  </h3>
                </div>
              </div>

              {/* Concise Sector Details */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs sm:text-sm text-[#4D4740] leading-relaxed">
                  {industry.application}
                </p>

                <div className="pt-3 border-t border-[#ECE5D8] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[#6C645B] truncate max-w-[215px]">
                    <strong className="text-[#141416]">Spec:</strong> {industry.keySpec}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#9B6B43] group-hover:text-[#141416] transition-colors shrink-0">
                    <span>Sector Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
