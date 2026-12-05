import React from 'react';
import { Expand, Info } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../../data/afriFittersData';
import { PortfolioCategory, PortfolioItem } from '../../types';

interface PortfolioSectionProps {
  selectedCategory: PortfolioCategory;
  onSelectCategory: (category: PortfolioCategory) => void;
  onOpenProject: (project: PortfolioItem, currentList: PortfolioItem[]) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onOpenProject,
}) => {
  const filteredItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="py-20 lg:py-28 bg-[#0D0D0F] text-[#FAF7F2] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Editorial Transparency Note */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#C59B6D] block">
              Project Portfolio &amp; Digital Showroom
            </span>
            <h2
              id="portfolio-heading"
              className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF7F2] leading-[1.08]"
            >
              Curated Joinery &amp;{' '}
              <span className="italic font-medium text-[#D8B48A]">Interior Installations.</span>
            </h2>
          </div>

          <div className="max-w-md flex items-start gap-2.5 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-[#FAF7F2]/70 leading-relaxed">
            <Info className="w-4 h-4 text-[#C59B6D] shrink-0 mt-0.5" />
            <span>
              Click any piece to inspect materials and scope. Items badged{' '}
              <strong className="text-[#D8B48A] font-medium">Design Direction Reference</strong>{' '}
              illustrate supplied architectural inspiration and joinery capabilities unless client ownership is formally confirmed.
            </span>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Portfolio Categories"
          className="flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible pb-4 mb-10 scrollbar-none border-b border-white/10"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'All'
                ? PORTFOLIO_ITEMS.length
                : PORTFOLIO_ITEMS.filter((item) => item.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-[11px] font-semibold uppercase tracking-[0.1em] border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#C59B6D] text-[#0D0D0F] border-[#C59B6D] shadow-[0_8px_24px_rgba(197,155,109,0.25)]'
                    : 'bg-[#151619] text-[#FAF7F2]/75 border-white/10 hover:text-[#FAF7F2] hover:border-[#C59B6D]/45'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`px-1.5 py-0.5 rounded font-mono-tech text-[10px] ${
                    isActive
                      ? 'bg-[#0D0D0F]/20 text-[#0D0D0F]'
                      : 'bg-white/8 text-[#C59B6D]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Visual Showroom Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => onOpenProject(item, filteredItems)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenProject(item, filteredItems);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${item.title}`}
              className="group relative rounded-2xl overflow-hidden bg-[#151619] border border-white/10 hover:border-[#C59B6D]/60 transition-all duration-400 cursor-pointer flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B6D]"
            >
              {/* Large Photograph */}
              <div className="relative h-72 sm:h-80 overflow-hidden bg-[#0A0A0C]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-106"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151619] via-transparent to-black/35" />

                {/* Top Category & Attribution Badges */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-[#0D0D0F]/85 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#C59B6D]">
                    {item.category}
                  </span>

                  <span className="w-9 h-9 rounded-full bg-[#0D0D0F]/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#FAF7F2] group-hover:bg-[#C59B6D] group-hover:text-[#0D0D0F] group-hover:border-[#C59B6D] transition-all">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Concise Card Footer */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10.5px] text-[#FAF7F2]/55">
                      {item.environment}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#D8B48A]">
                      {item.attribution}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#FAF7F2] leading-snug group-hover:text-[#D8B48A] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#FAF7F2]/70 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {/* Material Chips */}
                <div className="pt-3 border-t border-white/8 flex flex-wrap gap-1.5">
                  {item.materials.slice(0, 2).map((mat) => (
                    <span
                      key={mat}
                      className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/8 font-mono-tech text-[10px] text-[#FAF7F2]/75"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
