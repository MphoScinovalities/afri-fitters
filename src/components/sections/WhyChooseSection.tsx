import React from 'react';
import { ShieldCheck, Building2, ArrowRight } from 'lucide-react';
import { CLIENT_SECTORS, WHY_CHOOSE_ITEMS } from '../../data/afriFittersData';

interface WhyChooseSectionProps {
  onEnquire: () => void;
}

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ onEnquire }) => {
  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="py-20 lg:py-28 bg-[#F4EFE6] text-[#141416] border-y border-[#E2D9C8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141416]/6 border border-[#141416]/12">
              <ShieldCheck className="w-3.5 h-3.5 text-[#9B6B43]" />
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#684326]">
                Why Choose Afri Fitters
              </span>
            </div>

            <h2
              id="why-heading"
              className="font-display text-3xl sm:text-5xl font-semibold text-[#141416] leading-[1.08]"
            >
              Engineered for Reliability.{' '}
              <span className="italic font-medium text-[#8B5E3C]">Finished with Precision.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#544E46] max-w-md leading-relaxed">
            Whether outfitting a commercial concourse, boutique hotel lobby, or private residence, our focus remains structural accuracy and lasting visual appeal.
          </p>
        </div>

        {/* 6 Core Differentiator Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.number}
              className="p-7 rounded-2xl bg-[#FAF7F2] border border-[#E2D9C8] hover:border-[#9B6B43]/60 transition-all shadow-[0_8px_28px_rgba(20,20,22,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tech text-xs font-bold tracking-[0.18em] text-[#9B6B43]">
                    {item.number}
                  </span>
                  <span className="w-8 h-[1.5px] bg-[#C59B6D]" />
                </div>

                <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#141416]">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#575048] mt-2.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Industries & Decision-Makers Served Band */}
        <div className="mt-14 p-7 sm:p-10 rounded-2xl bg-[#141416] text-[#FAF7F2] border border-[#C59B6D]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C59B6D]">
              <Building2 className="w-4 h-4" />
              <span>Trusted Across Sectors</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF7F2]">
              Tailored Interior Fitting for Commercial &amp; Residential Clients
            </h3>

            <div className="flex flex-wrap gap-2 pt-1">
              {CLIENT_SECTORS.map((sector) => (
                <span
                  key={sector}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/12 text-xs font-medium text-[#FAF7F2]/85"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onEnquire}
            className="shrink-0 inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#C59B6D] hover:bg-[#D5B084] text-[#0D0D0F] text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer"
          >
            <span>Request a Quotation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
