import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_HIGHLIGHTS } from '../../data/afriFittersData';
import { PortfolioCategory } from '../../types';

interface FeaturedProjectsSectionProps {
  onSelectCategory: (category: PortfolioCategory) => void;
  onEnquireTopic: (projectType: string, contextTitle: string) => void;
}

export const FeaturedProjectsSection: React.FC<FeaturedProjectsSectionProps> = ({
  onSelectCategory,
  onEnquireTopic,
}) => {
  const [primary, ...secondary] = FEATURED_HIGHLIGHTS;

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="py-20 lg:py-28 bg-[#0D0D0F] bg-slatted-pattern border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#C59B6D] block mb-3">
              Signature Architectural Direction
            </span>
            <h2
              id="featured-heading"
              className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF7F2] leading-[1.08]"
            >
              Precision Woodwork.{' '}
              <span className="italic font-medium text-[#D8B48A]">Built to Command Space.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C59B6D] hover:text-[#FAF7F2] border-b border-[#C59B6D]/50 pb-1.5 transition-colors cursor-pointer"
          >
            <span>View All 24 Showroom Pieces</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Asymmetric Bento Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          {/* Primary 7-Column Feature */}
          {primary && (
            <article
              onClick={() => onSelectCategory(primary.category)}
              className="group lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#151619] border border-white/10 hover:border-[#C59B6D]/55 transition-all duration-500 min-h-[440px] sm:min-h-[560px] flex flex-col justify-end cursor-pointer"
            >
              <img
                src={primary.image}
                alt={primary.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/40 to-transparent" />

              <div className="relative z-10 p-6 sm:p-9 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C59B6D]">
                    {primary.eyebrow}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] text-[#FAF7F2]/80">
                    {primary.attribution}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-semibold text-[#FAF7F2] leading-tight">
                  {primary.title}
                </h3>

                <p className="text-sm text-[#FAF7F2]/80 max-w-xl leading-relaxed">
                  {primary.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/12">
                  <span className="font-mono-tech text-[11px] text-[#D8B48A]">
                    {primary.materials}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF7F2] group-hover:text-[#C59B6D] transition-colors">
                    <span>Explore {primary.category}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          )}

          {/* Stacked 5-Column Secondary Features */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-7">
            {secondary.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectCategory(item.category)}
                className="group relative flex-1 rounded-2xl overflow-hidden bg-[#151619] border border-white/10 hover:border-[#C59B6D]/55 transition-all duration-500 min-h-[265px] flex flex-col justify-end cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/95 via-[#0D0D0F]/45 to-transparent" />

                <div className="relative z-10 p-6 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#C59B6D]">
                      {item.eyebrow}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] text-[#FAF7F2]/75">
                      {item.attribution}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF7F2] leading-snug">
                    {item.title}
                  </h3>

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10.5px] text-[#FAF7F2]/70 truncate">
                      {item.materials}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEnquireTopic(item.category, item.title);
                      }}
                      className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C59B6D] hover:text-[#FAF7F2] cursor-pointer"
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
      </div>
    </section>
  );
};
