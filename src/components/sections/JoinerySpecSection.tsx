import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Layers, ArrowUpRight } from 'lucide-react';
import { JOINERY_SPEC_CATALOGUE } from '../../data/afriFittersData';
import { JoinerySpecProduct } from '../../types';

interface JoinerySpecSectionProps {
  onSelectSpecForQuote: (spec: JoinerySpecProduct) => void;
}

export const JoinerySpecSection: React.FC<JoinerySpecSectionProps> = ({
  onSelectSpecForQuote,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-[#121316] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="hidden sm:flex w-9 h-9 rounded-lg bg-[#C59B6D]/15 border border-[#C59B6D]/35 items-center justify-center shrink-0">
            <Layers className="w-4 h-4 text-[#D8B48A]" />
          </div>
          <div>
            <span className="text-xs font-mono-tech font-bold uppercase tracking-[0.16em] text-[#D8B48A] block">
              Architect, QS &amp; Developer Specification Schedules
            </span>
            <p className="text-xs text-[#FAF7F2]/65">
              Inspect standard material substrates, Blum soft-close hardware, LED integration, and workshop lead times across 8 joinery systems.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-[#C59B6D] border border-white/15 hover:border-[#C59B6D] text-xs font-bold uppercase tracking-[0.13em] text-[#FAF7F2] hover:text-[#0D0D0F] transition-all shrink-0 cursor-pointer"
        >
          <span>{isOpen ? 'Hide Technical Spec Schedules' : 'View Joinery Technical Specs (8 Systems)'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {isOpen && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {JOINERY_SPEC_CATALOGUE.map((spec) => (
              <div
                key={spec.id}
                className="p-6 rounded-2xl bg-[#181A1F] border border-white/10 hover:border-[#C59B6D]/50 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded bg-[#0D0D0F] border border-[#C59B6D]/40 font-mono-tech text-[11px] font-bold text-[#D8B48A]">
                      {spec.modelCode}
                    </span>
                    <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#FAF7F2]/60">
                      Lead Time: {spec.leadTime}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#FAF7F2]">
                    {spec.name}
                  </h3>

                  <div className="text-xs text-[#FAF7F2]/75 space-y-1.5 pt-2 border-t border-white/10">
                    <div>
                      <strong className="text-[#D8B48A]">Dimensions:</strong> {spec.dimensions}
                    </div>
                    <div>
                      <strong className="text-[#D8B48A]">Substrate &amp; Finish:</strong>{' '}
                      {spec.substrateAndFinish}
                    </div>
                    <div>
                      <strong className="text-[#D8B48A]">Hardware &amp; Lighting:</strong>{' '}
                      {spec.hardwareAndLighting}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-mono-tech text-[#FAF7F2]/55">
                    {spec.division} • {spec.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectSpecForQuote(spec)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#C59B6D]/15 hover:bg-[#C59B6D] text-[#D8B48A] hover:text-[#0D0D0F] border border-[#C59B6D]/35 text-[11px] font-bold uppercase tracking-[0.12em] transition-all cursor-pointer"
                  >
                    <span>Specify in BOQ</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
