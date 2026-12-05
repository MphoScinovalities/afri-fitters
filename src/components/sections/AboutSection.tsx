import React from 'react';
import { Compass, Ruler, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/afriFittersData';

interface AboutSectionProps {
  onEnquire: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onEnquire }) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 lg:py-28 bg-[#FAF7F2] text-[#141416] border-y border-[#E4DDD0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Visual Composition (6 Columns) */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              {/* Tall Atrium Timber Bar Photo */}
              <div className="col-span-7 relative rounded-2xl overflow-hidden shadow-[0_24px_50px_rgba(20,20,22,0.16)] border border-[#DFD6C7]">
                <img
                  src="/images/about/about-atrium-bar.webp"
                  alt="Custom slatted ceiling bulkhead and solid timber bar counter installation"
                  loading="lazy"
                  className="w-full h-[380px] sm:h-[470px] object-cover object-center"
                />
                <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-lg bg-[#0D0D0F]/85 backdrop-blur-md text-[#FAF7F2]">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#C59B6D]">
                    Architectural Bulkheads &amp; Bars
                  </p>
                </div>
              </div>

              {/* Detail Joinery Photo + Stat Badge */}
              <div className="col-span-5 space-y-4">
                <div className="p-5 rounded-2xl bg-[#141416] text-[#FAF7F2] border border-[#C59B6D]/35 shadow-lg">
                  <Ruler className="w-5 h-5 text-[#C59B6D] mb-2.5" />
                  <p className="font-display text-2xl font-semibold leading-tight text-[#FAF7F2]">
                    Bespoke Fit
                  </p>
                  <p className="text-xs text-[#FAF7F2]/70 mt-1 leading-relaxed">
                    Custom-built to exact architectural tolerances and site workflows.
                  </p>
                </div>

                <div className="relative rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(20,20,22,0.14)] border border-[#DFD6C7]">
                  <img
                    src="/images/about/about-fluted-planter.webp"
                    alt="Precision mitered fluted oak slats and matte black joinery"
                    loading="lazy"
                    className="w-full h-[240px] sm:h-[290px] object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Brand Story (6 Columns) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141416]/6 border border-[#141416]/12">
              <Compass className="w-3.5 h-3.5 text-[#9B6B43]" />
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#684326]">
                About Afri Fitters
              </span>
            </div>

            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-5xl font-semibold text-[#141416] leading-[1.08]"
            >
              Architectural Carpentry &amp; Custom Interior Installations.
            </h2>

            <p className="text-base sm:text-lg text-[#3C3833] leading-relaxed">
              Afri Fitters specialises in professional carpentry, custom cabinetry and tailored interior-fitting solutions for residential homes, hospitality venues, retail stores and commercial workspaces.
            </p>

            <p className="text-sm sm:text-base text-[#57514A] leading-relaxed">
              From illuminated commercial service counters and hotel reception desks to contemporary kitchens, wardrobes and glass display cabinetry, every installation unites structural durability, modern African design sensibility and meticulous finishing.
            </p>

            {/* Concise Quality Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Precision workshop joinery & edge finishing',
                'Integrated LED lighting & power routing',
                'Commercial-grade hardwoods, veneers & stone',
                'Clean, coordinated on-site installation',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9B6B43] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-[#2A2622]">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={onEnquire}
                className="px-6 py-3.5 rounded-xl bg-[#141416] hover:bg-[#292521] text-[#FAF7F2] text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer"
              >
                Discuss Your Project Requirements
              </button>
            </div>
          </div>
        </div>

        {/* 4-Step Execution Workflow Bar */}
        <div className="mt-16 pt-12 border-t border-[#DFD6C7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl bg-white border border-[#E6DFD3] shadow-[0_6px_24px_rgba(20,20,22,0.04)]"
            >
              <span className="font-mono-tech text-xs font-semibold text-[#9B6B43] tracking-[0.18em]">
                STEP {item.step}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#141416] mt-1.5">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5A534B] mt-2 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
