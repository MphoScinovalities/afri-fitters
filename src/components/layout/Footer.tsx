import React from 'react';
import { Phone, ShieldCheck, ArrowUpRight, Lock } from 'lucide-react';
import { AfriFittersLogo } from '../brand/AfriFittersLogo';
import { CompanyConfig, PortfolioCategory } from '../../types';
import { PORTFOLIO_CATEGORIES, SERVICES_DATA } from '../../data/afriFittersData';

interface FooterProps {
  companyConfig: CompanyConfig;
  onNavigate: (sectionId: string) => void;
  onSelectPortfolioCategory: (category: PortfolioCategory) => void;
  onOpenQuote: () => void;
  onOpenBrandKit: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  companyConfig,
  onNavigate,
  onSelectPortfolioCategory,
  onOpenQuote,
  onOpenBrandKit,
  onOpenAdmin,
}) => {
  return (
    <footer className="bg-[#08080A] text-[#FAF7F2] pt-16 pb-10 border-t border-white/12 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Callout Banner (Matching Afri Fans / VentAxis Specification) */}
        <div className="bg-gradient-to-r from-[#171615] via-[#2A2118] to-[#593E25] rounded-2xl p-7 sm:p-9 mb-14 shadow-2xl border border-[#C59B6D]/35 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="inline-block text-[#0D0D0F] bg-[#D8B48A] px-3 py-1 rounded-full text-[11px] font-mono-tech uppercase tracking-[0.16em] font-bold">
              Custom Carpentry, Cabinetry &amp; Shopfitting
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-semibold text-[#FAF7F2]">
              Ready to transform your commercial, hospitality or residential space?
            </h3>
            <p className="text-[#FAF7F2]/80 text-xs sm:text-sm max-w-2xl">
              Turnkey hotel &amp; office reception counters, illuminated cinema and retail stations, contemporary kitchens, wardrobes, and architectural woodwork across Gauteng.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onOpenQuote}
              className="px-6 py-3.5 bg-[#FAF7F2] hover:bg-[#D8B48A] text-[#0D0D0F] font-extrabold text-xs uppercase tracking-[0.13em] rounded-xl shadow-lg transition-all flex items-center gap-2 group cursor-pointer"
            >
              <span>REQUEST PROJECT QUOTE</span>
              <ArrowUpRight className="w-4 h-4 text-[#9B6B43] group-hover:text-[#0D0D0F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <a
              href={`tel:${companyConfig.telephone.replace(/\s+/g, '')}`}
              className="px-5 py-3.5 bg-[#0D0D0F]/85 hover:bg-[#0D0D0F] text-[#FAF7F2] font-semibold text-xs rounded-xl border border-white/20 transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#C59B6D]" />
              <span>{companyConfig.telephone}</span>
            </a>
          </div>
        </div>

        {/* Main 5-Column Corporate Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Column 1-2: Brand & Configurable Legal Entity */}
          <div className="lg:col-span-2 space-y-4">
            <AfriFittersLogo variant="light" />
            <p className="text-[#FAF7F2]/65 text-xs leading-relaxed max-w-sm mt-3">
              Afri Fitters is a premier carpentry, bespoke cabinetry, and commercial interior-fitting contractor in Gauteng, South Africa. Delivering precision reception counters, hospitality bars, retail shopfitting, and luxury residential joinery.
            </p>

            {/* Legal Entity & Gauteng Depot Box */}
            <div className="p-4 bg-[#111215] rounded-xl border border-white/10 text-xs space-y-1.5 text-[#FAF7F2]/75">
              <div className="flex items-center gap-1.5 text-[#FAF7F2] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#C59B6D]" />
                <span>{companyConfig.legalCompanyName}</span>
              </div>
              <div className="text-[11px] text-[#FAF7F2]/55 font-mono-tech">
                Registration: {companyConfig.registrationNumber}
              </div>
              <div className="text-[11px] text-[#FAF7F2]/55 font-mono-tech">
                VAT: {companyConfig.vatNumber}
              </div>
              <div className="text-[11px] text-[#FAF7F2]/60 pt-1.5 border-t border-white/8">
                {companyConfig.physicalAddress}
              </div>
              <div className="text-[11px] text-[#D8B48A] font-mono-tech pt-0.5">
                Tel: {companyConfig.telephone} • Call/WhatsApp: {companyConfig.emergencyHotline}
              </div>
              <div className="text-[11px] text-[#FAF7F2]/70 font-mono-tech">
                {companyConfig.email}
              </div>
            </div>
          </div>

          {/* Column 3: Core Carpentry Divisions */}
          <div className="space-y-3">
            <h4 className="font-mono-tech font-semibold text-[#C59B6D] text-xs uppercase tracking-[0.16em]">
              Specialist Divisions
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF7F2]/75">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="hover:text-[#C59B6D] transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Portfolio Showroom & Master Catalogue */}
          <div className="space-y-3">
            <h4 className="font-mono-tech font-semibold text-[#C59B6D] text-xs uppercase tracking-[0.16em]">
              Catalogue &amp; Showroom
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF7F2]/75">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalogue')}
                  className="text-[#D8B48A] hover:text-[#FAF7F2] font-bold transition-colors text-left cursor-pointer"
                >
                  ★ Full Master Catalogue (All 93 Photos)
                </button>
              </li>
              {PORTFOLIO_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectPortfolioCategory(cat)}
                    className="hover:text-[#C59B6D] transition-colors text-left cursor-pointer"
                  >
                    {cat === 'All' ? 'Showroom Highlights (24)' : cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Gauteng Operational Hubs & Compliance */}
          <div className="space-y-3">
            <h4 className="font-mono-tech font-semibold text-[#C59B6D] text-xs uppercase tracking-[0.16em]">
              Gauteng Operational Hubs
            </h4>
            <div className="space-y-2 text-xs text-[#FAF7F2]/70">
              <div>
                <span className="font-semibold text-[#FAF7F2]">Johannesburg:</span> Lyndhurst, Sandton, Rosebank, Randburg, CBD.
              </div>
              <div>
                <span className="font-semibold text-[#FAF7F2]">Ekurhuleni:</span> Bedfordview, Kempton Park, Boksburg, Germiston.
              </div>
              <div>
                <span className="font-semibold text-[#FAF7F2]">Tshwane (Pretoria):</span> Menlyn, Centurion, Hatfield, East.
              </div>
              <div>
                <span className="font-semibold text-[#FAF7F2]">Greater Gauteng:</span> Midrand, Waterfall &amp; Vaal Triangle.
              </div>
            </div>

            <div className="pt-3 border-t border-white/10">
              <div className="text-[11px] text-[#C59B6D] font-semibold mb-1">
                Craft &amp; Trade Standards:
              </div>
              <div className="text-[10.5px] text-[#FAF7F2]/55 space-y-0.5">
                <div>• SANS 10400 Interior Building Compliance</div>
                <div>• SANS 10142-1 Illuminated Joinery Wiring</div>
                <div>• OHSAct 85 of 1993 Site Fitting Safety</div>
                <div>• SABS Commercial Board &amp; Timber Specs</div>
              </div>
            </div>
          </div>
        </div>

        {/* POPIA & Regulatory Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/55">
          <div className="space-y-1 text-center md:text-left">
            <div>
              &copy; {new Date().getFullYear()} {companyConfig.legalCompanyName}. All rights reserved. Crafting Spaces. Creating Experiences.
            </div>
            <div className="text-[11px] text-[#FAF7F2]/45">
              POPIA Notice: Afri Fitters processes client and project data strictly in accordance with the Protection of Personal Information Act No. 4 of 2013 (POPIA).
            </div>
          </div>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            <button
              type="button"
              onClick={onOpenBrandKit}
              className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
            >
              Brand Identity Guidelines
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
            >
              Direct Workshop Contact
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="flex items-center gap-1 hover:text-[#C59B6D] transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              <span>Admin Management</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
