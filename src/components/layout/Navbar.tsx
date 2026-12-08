import React, { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Layers,
  Lock,
} from 'lucide-react';
import { AfriFittersLogo } from '../brand/AfriFittersLogo';
import { CompanyConfig } from '../../types';
import { SERVICES_DATA } from '../../data/afriFittersData';

interface NavbarProps {
  activeSection: string;
  companyConfig: CompanyConfig;
  onNavigate: (sectionId: string) => void;
  onOpenQuote: (prefillService?: string) => void;
  onOpenBrandKit: () => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  companyConfig,
  onNavigate,
  onOpenQuote,
  onOpenBrandKit,
  onOpenAdmin,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 25);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0D0D0F] transition-all duration-300">
      {/* Top Gauteng Utility Announcement Bar (Matching Afri Fans / VentAxis Specification) */}
      <div className="bg-[#08080A] text-[#FAF7F2]/85 text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <a
              href={companyConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#C59B6D] hover:text-[#D8B48A] font-semibold transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>77 Wilmington Crescent, Lyndhurst • Gauteng</span>
            </a>
            <span className="hidden md:inline-block text-white/25">•</span>
            <span className="hidden md:inline-block text-[#FAF7F2]/70">
              Custom Carpentry, Cabinetry &amp; Commercial Shopfitting
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <a
              href={`tel:${companyConfig.telephone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1 hover:text-[#C59B6D] transition-colors"
              title="Landline"
            >
              <Phone className="w-3.5 h-3.5 text-[#C59B6D]" />
              <span className="font-medium">{companyConfig.telephone}</span>
            </a>
            <span className="text-white/25">|</span>
            <a
              href={`tel:${companyConfig.emergencyHotline.replace(/\s+/g, '')}`}
              className="flex items-center gap-1 hover:text-[#C59B6D] transition-colors font-medium"
              title="Call Mobile Desk"
            >
              <span>Call: {companyConfig.emergencyHotline}</span>
            </a>
            <span className="hidden sm:inline-block text-white/25">|</span>
            <a
              href={`https://wa.me/${companyConfig.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              title="WhatsApp Project Desk"
            >
              <span>WhatsApp</span>
            </a>
            <span className="hidden lg:inline-block text-white/25">|</span>
            <a
              href={`mailto:${companyConfig.email}`}
              className="hidden lg:flex items-center gap-1 hover:text-[#C59B6D] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#C59B6D]" />
              <span>{companyConfig.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div
        className={`px-4 sm:px-6 transition-all duration-300 border-b ${
          isScrolled
            ? 'py-3 bg-[#0D0D0F]/95 backdrop-blur-xl border-[#C59B6D]/25 shadow-[0_12px_30px_rgba(0,0,0,0.5)]'
            : 'py-4 bg-[#0D0D0F] border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-left focus:outline-none cursor-pointer shrink-0"
            aria-label="Afri Fitters Home"
          >
            <AfriFittersLogo variant="light" />
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.09em] text-[#FAF7F2]/85 shrink-0"
          >
            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className={`whitespace-nowrap px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                activeSection === 'about'
                  ? 'text-[#C59B6D] bg-white/6'
                  : 'hover:text-[#C59B6D]'
              }`}
            >
              About Us
            </button>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => handleNavClick('services')}
                className={`whitespace-nowrap px-3 py-2 rounded-lg flex items-center gap-1 transition-colors cursor-pointer ${
                  activeSection === 'services'
                    ? 'text-[#C59B6D] bg-white/6'
                    : 'hover:text-[#C59B6D]'
                }`}
              >
                <span>Our Services</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-75" />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-80 bg-[#151619] rounded-xl shadow-2xl border border-[#C59B6D]/30 p-2.5 mt-1 space-y-1 z-50 normal-case tracking-normal">
                  <button
                    type="button"
                    onClick={() => handleNavClick('services')}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/6 text-xs font-bold text-[#C59B6D] uppercase tracking-wider flex items-center justify-between cursor-pointer"
                  >
                    <span>All 6 Carpentry &amp; Fitting Divisions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="border-t border-white/10 my-1" />
                  {SERVICES_DATA.map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => {
                        setServicesDropdownOpen(false);
                        onOpenQuote(srv.title);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/6 text-xs cursor-pointer group"
                    >
                      <div className="font-semibold text-[#FAF7F2] group-hover:text-[#C59B6D] transition-colors">
                        {srv.number}. {srv.title}
                      </div>
                      <div className="text-[11px] text-[#FAF7F2]/55 line-clamp-1">
                        {srv.bestFor}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('portfolio')}
              className={`whitespace-nowrap px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                activeSection === 'portfolio'
                  ? 'text-[#C59B6D] bg-white/6'
                  : 'hover:text-[#C59B6D]'
              }`}
            >
              Portfolio (24)
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('catalogue')}
              className={`whitespace-nowrap px-3 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeSection === 'catalogue'
                  ? 'text-[#0D0D0F] bg-[#D8B48A] font-extrabold'
                  : 'text-[#D8B48A] bg-[#C59B6D]/12 border border-[#C59B6D]/30 hover:bg-[#C59B6D]/25'
              }`}
            >
              <span>Catalogue (93)</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('industries')}
              className={`whitespace-nowrap px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                activeSection === 'industries'
                  ? 'text-[#C59B6D] bg-white/6'
                  : 'hover:text-[#C59B6D]'
              }`}
            >
              Industries We Serve
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('why-us')}
              className={`whitespace-nowrap px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                activeSection === 'why-us'
                  ? 'text-[#C59B6D] bg-white/6'
                  : 'hover:text-[#C59B6D]'
              }`}
            >
              Why Choose Us
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`whitespace-nowrap px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                activeSection === 'contact'
                  ? 'text-[#C59B6D] bg-white/6'
                  : 'hover:text-[#C59B6D]'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Primary Quote Wizard CTA */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="whitespace-nowrap px-5 py-2.5 bg-gradient-to-r from-[#C59B6D] to-[#D8B48A] hover:from-[#D8B48A] hover:to-[#C59B6D] text-[#0D0D0F] font-extrabold text-xs uppercase tracking-[0.12em] rounded-lg shadow-md hover:shadow-[#C59B6D]/25 transition-all duration-200 flex items-center gap-2 group cursor-pointer"
            >
              <span>REQUEST A QUOTE</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1.5 xl:hidden shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="sm:hidden px-2.5 py-2 rounded-lg bg-[#C59B6D] text-[#0D0D0F] text-[10px] font-extrabold uppercase tracking-[0.1em] cursor-pointer whitespace-nowrap"
            >
              Quote
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Navigation Menu"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center text-[#FAF7F2] hover:border-[#C59B6D] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-white/15 bg-[#121316] px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-1 font-semibold text-sm text-[#FAF7F2]/90">
            {[
              { id: 'home', label: '• Home & Architectural Showcase' },
              { id: 'about', label: '• About Afri Fitters' },
              { id: 'services', label: '• Our 6 Carpentry & Fitting Divisions' },
              { id: 'catalogue', label: '• Master Product & Photo Catalogue (All 93)' },
              { id: 'portfolio', label: '• Project Portfolio Showroom (24)' },
              { id: 'industries', label: '• Industries We Serve (Hotels, Malls, Homes)' },
              { id: 'why-us', label: '• Why Choose Afri Fitters' },
              { id: 'contact', label: '• Contact Lyndhurst Workshop & Desk' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="text-left px-3 py-2.5 rounded-lg hover:bg-white/8 hover:text-[#C59B6D] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3 bg-[#C59B6D] text-[#0D0D0F] font-extrabold text-xs uppercase tracking-[0.14em] text-center rounded-lg shadow-sm cursor-pointer"
            >
              REQUEST PROJECT QUOTATION
            </button>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBrandKit();
                }}
                className="py-2.5 px-3 border border-white/15 bg-white/5 rounded-lg text-[#FAF7F2]/85 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-[#C59B6D]" />
                <span>Brand Identity</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="py-2.5 px-3 border border-white/15 bg-white/5 rounded-lg text-[#FAF7F2]/85 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Admin Portal</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
