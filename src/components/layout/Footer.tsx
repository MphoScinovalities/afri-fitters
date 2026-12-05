import React from 'react';
import { ArrowUp, SlidersHorizontal } from 'lucide-react';
import { AfriFittersLogo } from '../brand/AfriFittersLogo';
import { CompanyConfig, PortfolioCategory } from '../../types';
import { SERVICES_DATA } from '../../data/afriFittersData';

interface FooterProps {
  companyConfig: CompanyConfig;
  onNavigate: (sectionId: string) => void;
  onSelectPortfolioCategory: (category: PortfolioCategory) => void;
  onOpenConfig: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  companyConfig,
  onNavigate,
  onSelectPortfolioCategory,
  onOpenConfig,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#09090B] text-[#FAF7F2] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <AfriFittersLogo variant="light" />
            <p className="text-xs sm:text-sm text-[#FAF7F2]/65 leading-relaxed max-w-sm">
              Professional carpentry, custom cabinetry, commercial shopfitting, and bespoke interior-fitting solutions for homes, hospitality, and commercial environments.
            </p>
            <p className="font-display italic text-lg text-[#D8B48A]">
              &ldquo;Crafting Spaces. Creating Experiences.&rdquo;
            </p>
          </div>

          {/* Navigation Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C59B6D]">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#FAF7F2]/75">
              {[
                { id: 'home', label: 'Home' },
                { id: 'featured', label: 'Featured Work' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Our Services' },
                { id: 'portfolio', label: 'Project Portfolio' },
                { id: 'why-us', label: 'Why Afri Fitters' },
                { id: 'contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#C59B6D] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialist Services Column (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C59B6D]">
              Specialist Fitting
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#FAF7F2]/75">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectPortfolioCategory(service.portfolioCategory)}
                    className="hover:text-[#C59B6D] transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary Column (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C59B6D]">
                Enquiry Desk
              </h3>
              <button
                type="button"
                onClick={onOpenConfig}
                className="inline-flex items-center gap-1 text-[11px] text-[#FAF7F2]/60 hover:text-[#C59B6D] cursor-pointer"
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span>Configure</span>
              </button>
            </div>

            <div className="space-y-2 text-xs text-[#FAF7F2]/70 font-mono-tech">
              <p>{companyConfig.phoneDisplay}</p>
              <p className="break-all">{companyConfig.emailDisplay}</p>
              <p>{companyConfig.workshopLocation}</p>
              <p className="font-sans-arch text-[#FAF7F2]/55 pt-1">
                {companyConfig.operatingHours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/50">
          <p>
            &copy; {new Date().getFullYear()} Afri Fitters. All rights reserved. Custom Carpentry, Cabinetry &amp; Interior Fitting.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[#FAF7F2]/80 hover:text-[#C59B6D] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
