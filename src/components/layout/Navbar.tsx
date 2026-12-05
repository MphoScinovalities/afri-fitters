import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, SlidersHorizontal, MessageCircle } from 'lucide-react';
import { AfriFittersLogo } from '../brand/AfriFittersLogo';
import { CompanyConfig } from '../../types';
import { buildWhatsAppEnquiryUrl } from '../../data/companyConfig';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenConfig: () => void;
  companyConfig: CompanyConfig;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'featured', label: 'Featured' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'why-us', label: 'Why Afri Fitters' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenConfig,
  companyConfig,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  const whatsappHref = buildWhatsAppEnquiryUrl(companyConfig.whatsappNumber, {});

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0D0D0F]/92 backdrop-blur-xl border-b border-[#C59B6D]/20 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#0D0D0F]/85 via-[#0D0D0F]/45 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B6D] rounded-lg cursor-pointer"
            aria-label="Afri Fitters Home"
          >
            <AfriFittersLogo variant="light" />
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-0.5 shrink-0">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative whitespace-nowrap px-3 py-2 text-[11.5px] font-semibold uppercase tracking-[0.11em] transition-colors cursor-pointer rounded-md ${
                    isActive
                      ? 'text-[#C59B6D]'
                      : 'text-[#FAF7F2]/80 hover:text-[#FAF7F2]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-[1.5px] bg-[#C59B6D] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenConfig}
              title="Configure Official Contact & WhatsApp Details"
              aria-label="Configure Official Contact & WhatsApp Details"
              className="p-2.5 rounded-lg border border-white/12 bg-white/5 hover:bg-white/10 hover:border-[#C59B6D]/50 text-[#FAF7F2]/75 hover:text-[#C59B6D] transition-all cursor-pointer shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 text-xs font-semibold uppercase tracking-[0.12em] transition-all shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="whitespace-nowrap inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C59B6D] hover:bg-[#D4AF83] text-[#0D0D0F] text-xs font-bold uppercase tracking-[0.13em] transition-all shadow-[0_6px_22px_rgba(197,155,109,0.28)] cursor-pointer shrink-0"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 xl:hidden shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="md:hidden px-2.5 py-2 rounded-lg bg-[#C59B6D] text-[#0D0D0F] text-[10px] font-bold uppercase tracking-[0.1em] cursor-pointer whitespace-nowrap"
            >
              Enquire
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center text-[#FAF7F2] hover:border-[#C59B6D] transition-colors cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden bg-[#0D0D0F]/96 backdrop-blur-2xl flex flex-col justify-between p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <AfriFittersLogo variant="light" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center text-[#FAF7F2] hover:border-[#C59B6D] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="my-auto py-8 flex flex-col gap-2">
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between py-3.5 px-4 rounded-xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#C59B6D]/15 border-[#C59B6D]/50 text-[#FAF7F2]'
                      : 'bg-white/[0.02] border-white/8 text-[#FAF7F2]/80 hover:text-[#FAF7F2] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono-tech text-xs text-[#C59B6D]">
                      0{index + 1}
                    </span>
                    <span className="font-display text-2xl font-semibold tracking-wide">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#C59B6D]" />
                </button>
              );
            })}
          </nav>

          <div className="border-t border-white/10 pt-5 space-y-3">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="w-full py-3.5 px-5 rounded-xl bg-[#C59B6D] text-[#0D0D0F] text-xs font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Request Project Quotation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConfig();
              }}
              className="w-full py-3 px-4 rounded-xl border border-white/15 bg-white/5 text-[#FAF7F2]/80 text-xs font-medium flex items-center justify-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C59B6D]" />
              <span>Configure Contact &amp; WhatsApp Settings</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
