import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SERVICES_DATA } from '../../data/afriFittersData';
import { PortfolioCategory } from '../../types';

interface ServicesSectionProps {
  onViewPortfolioCategory: (category: PortfolioCategory) => void;
  onRequestServiceQuote: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onViewPortfolioCategory,
  onRequestServiceQuote,
}) => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 lg:py-28 bg-[#121316] text-[#FAF7F2] bg-architectural-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C59B6D]/12 border border-[#C59B6D]/35">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B6D]" />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C59B6D]">
              Our Services
            </span>
          </div>

          <h2
            id="services-heading"
            className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF7F2] leading-[1.08]"
          >
            Six Specialist Divisions.{' '}
            <span className="italic font-medium text-[#D8B48A]">One Craft Standard.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#FAF7F2]/70 max-w-2xl leading-relaxed">
            Tailored interior fitting, bespoke joinery, and commercial shopfitting engineered for residential elegance and high-traffic commercial performance.
          </p>
        </div>

        {/* 6 Visual Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              className="group rounded-2xl overflow-hidden bg-[#181A1F] border border-white/10 hover:border-[#C59B6D]/55 transition-all duration-400 flex flex-col shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
            >
              {/* Service Visual */}
              <div className="relative h-60 overflow-hidden bg-[#0D0D0F]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181A1F] via-transparent to-black/25" />

                <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#0D0D0F]/85 backdrop-blur-md border border-[#C59B6D]/45 font-mono-tech text-xs font-semibold text-[#C59B6D]">
                  {service.number}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3.5">
                  <h3 className="font-display text-2xl sm:text-[27px] font-semibold text-[#FAF7F2] leading-tight group-hover:text-[#D8B48A] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#FAF7F2]/70 leading-relaxed">
                    {service.tagline}
                  </p>

                  {/* Deliverables List */}
                  <ul className="pt-2 grid grid-cols-1 gap-2 border-t border-white/8">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#FAF7F2]/85"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C59B6D] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2.5 text-[11px] text-[#D8B48A]/90 font-medium">
                    <span className="uppercase font-mono-tech tracking-wider text-[#FAF7F2]/45 mr-1.5">
                      Ideal for:
                    </span>
                    {service.bestFor}
                  </div>
                </div>

                {/* Interactive Card Actions */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onViewPortfolioCategory(service.portfolioCategory)}
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/75 hover:text-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    View Gallery
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestServiceQuote(service.title)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C59B6D]/15 hover:bg-[#C59B6D] text-[#C59B6D] hover:text-[#0D0D0F] border border-[#C59B6D]/35 text-[11px] font-bold uppercase tracking-[0.12em] transition-all cursor-pointer"
                  >
                    <span>Request Quote</span>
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
};
