'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  MessageSquare,
  Layers,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { COMPANY_DETAILS } from '@/lib/constants';
import { SERVICES_DATA } from '@/data/afriFittersData';

interface NavbarProps {
  onOpenQuote?: (prefillService?: string) => void;
}

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  // Subtle GSAP header entrance
  useEffect(() => {
    if (typeof window === 'undefined' || !headerRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );
    }, headerRef);
    return () => ctx.revert();
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Services', hasDropdown: true },
    { href: '/projects', label: 'Projects' },
    { href: '/catalogue', label: 'Catalogue (93)' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 left-0 right-0 z-50 w-full transition-all duration-300 border-b bg-ivory-100',
        isScrolled
          ? 'border-bronze-400/70 shadow-md'
          : 'border-ivory-300'
      )}
    >
      {/* Top Executive Utility Bar */}
      <div className="bg-charcoal-950 text-ivory-200 text-2xs py-2 px-4 border-b border-bronze-500/25">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <a
            href={COMPANY_DETAILS.address.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-bronze-300 hover:text-ivory-50 font-medium transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-bronze-400 shrink-0" />
            <span>77 Wilmington Crescent, Lyndhurst, Johannesburg</span>
          </a>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <a
              href={`tel:${COMPANY_DETAILS.contact.officeTel}`}
              className="inline-flex items-center gap-1 hover:text-bronze-300 transition-colors"
            >
              <Phone className="w-3 h-3 text-bronze-400" />
              <span>{COMPANY_DETAILS.contact.officeDisplay}</span>
            </a>
            <span className="text-ivory-400/30">|</span>
            <a
              href={`tel:${COMPANY_DETAILS.contact.mobileTel}`}
              className="hover:text-bronze-300 transition-colors"
            >
              Call: {COMPANY_DETAILS.contact.mobileDisplay}
            </a>
            <span className="hidden sm:inline text-ivory-400/30">|</span>
            <a
              href={COMPANY_DETAILS.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
            >
              <span>WhatsApp</span>
            </a>
            <span className="hidden md:inline text-ivory-400/30">|</span>
            <a
              href={`mailto:${COMPANY_DETAILS.contact.email}`}
              className="hidden md:inline-flex items-center gap-1 hover:text-bronze-300 transition-colors"
            >
              <Mail className="w-3 h-3 text-bronze-400" />
              <span>{COMPANY_DETAILS.contact.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className={cn('max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300', isScrolled ? 'py-3' : 'py-3.5 sm:py-4')}>
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="focus:outline-none focus:ring-2 focus:ring-bronze-400 rounded-sm shrink-0"
            aria-label="AfriFitters Home"
          >
            <BrandLogo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Main Navigation">
            {navLinks.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <Link
                      href="/services"
                      className={cn(
                        'whitespace-nowrap inline-flex items-center gap-1 text-xs tracking-wider uppercase font-bold transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-bronze-500 after:transition-all after:duration-300',
                        isActive
                          ? 'text-bronze-600 after:w-full'
                          : 'text-charcoal-900 hover:text-bronze-600 after:w-0 hover:after:w-full'
                      )}
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={cn(
                          'w-3.5 h-3.5 transition-transform duration-200',
                          servicesDropdownOpen ? 'rotate-180 text-bronze-600' : 'text-charcoal-600'
                        )}
                      />
                    </Link>

                    {servicesDropdownOpen && (
                      <div className="absolute top-full -left-10 pt-3 w-[380px] animate-fade-in z-50">
                        <div className="p-4 bg-white border border-ivory-300 rounded-sm shadow-xl">
                          <div className="px-2 pb-2.5 mb-2 border-b border-ivory-300 flex items-center justify-between">
                            <span className="text-[11px] font-mono tracking-widest uppercase text-bronze-600 font-bold">
                              Specialist Joinery Divisions
                            </span>
                            <span className="text-[11px] font-mono text-charcoal-500">
                              01 — 06
                            </span>
                          </div>

                          <div className="space-y-1">
                            {SERVICES_DATA.map((service) => (
                              <Link
                                key={service.id}
                                href={`/services#${service.id}`}
                                onClick={() => setServicesDropdownOpen(false)}
                                className="flex items-center justify-between p-2.5 rounded-sm hover:bg-ivory-100 transition-colors group/srv"
                              >
                                <div className="pr-3">
                                  <span className="font-display text-base font-bold text-charcoal-950 group-hover/srv:text-bronze-600 transition-colors block leading-tight">
                                    {service.title}
                                  </span>
                                  <span className="text-xs text-charcoal-600 block line-clamp-1 mt-0.5">
                                    {service.bestFor}
                                  </span>
                                </div>
                                <span className="font-mono text-xs font-bold text-bronze-600 shrink-0">
                                  {service.number}
                                </span>
                              </Link>
                            ))}
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-ivory-300 flex items-center justify-between gap-2">
                            <Link
                              href="/catalogue"
                              onClick={() => setServicesDropdownOpen(false)}
                              className="flex-1 p-2 rounded-sm bg-ivory-100 hover:bg-ivory-200 border border-ivory-300 text-xs font-mono font-bold text-charcoal-950 text-center transition-colors"
                            >
                              93-Photo Catalogue
                            </Link>
                            {onOpenQuote ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setServicesDropdownOpen(false);
                                  onOpenQuote();
                                }}
                                className="flex-1 p-2 rounded-sm bg-bronze-400 hover:bg-bronze-300 text-charcoal-950 text-xs font-mono font-bold uppercase tracking-wider text-center transition-colors cursor-pointer"
                              >
                                Request Quote
                              </button>
                            ) : (
                              <Link
                                href="/contact"
                                className="flex-1 p-2 rounded-sm bg-bronze-400 hover:bg-bronze-300 text-charcoal-950 text-xs font-mono font-bold uppercase tracking-wider text-center transition-colors"
                              >
                                Request Quote
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'whitespace-nowrap text-xs tracking-wider uppercase font-bold transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-bronze-500 after:transition-all after:duration-300',
                    isActive
                      ? 'text-bronze-600 after:w-full'
                      : 'text-charcoal-900 hover:text-bronze-600 after:w-0 hover:after:w-full'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden sm:flex items-center shrink-0">
            {onOpenQuote ? (
              <Button variant="primary" size="sm" withArrow onClick={() => onOpenQuote()}>
                Request a Quote
              </Button>
            ) : (
              <Button variant="primary" size="sm" withArrow href="/contact">
                Request a Quote
              </Button>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            {onOpenQuote ? (
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="sm:hidden text-[11px] uppercase tracking-wider font-bold py-2 px-3 rounded-sm bg-bronze-400 text-charcoal-950"
              >
                Quote
              </button>
            ) : (
              <Link
                href="/contact"
                className="sm:hidden text-[11px] uppercase tracking-wider font-bold py-2 px-3 rounded-sm bg-bronze-400 text-charcoal-950"
              >
                Quote
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile navigation menu"
              aria-expanded={mobileMenuOpen}
              className="p-2.5 rounded-sm bg-white text-charcoal-950 border border-ivory-300 hover:border-bronze-400 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Deliberately Designed Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-ivory-100 border-t border-ivory-300 px-4 pt-4 pb-6 shadow-xl animate-fade-in">
          <nav className="flex flex-col divide-y divide-ivory-300" aria-label="Mobile Navigation">
            {navLinks.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'py-3.5 px-2 flex items-center justify-between text-sm font-bold uppercase tracking-wider transition-colors',
                    isActive ? 'text-bronze-600' : 'text-charcoal-950 hover:text-bronze-600'
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-bronze-500" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 pt-4 border-t border-ivory-300 space-y-3">
            {onOpenQuote ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-3.5 px-5 rounded-sm bg-bronze-400 text-charcoal-950 font-extrabold text-xs uppercase tracking-widest text-center shadow-sm"
              >
                Request a Project Quote
              </button>
            ) : (
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-3.5 px-5 rounded-sm bg-bronze-400 text-charcoal-950 font-extrabold text-xs uppercase tracking-widest text-center shadow-sm"
              >
                Request a Project Quote
              </Link>
            )}

            <div className="grid grid-cols-2 gap-2.5 text-xs font-mono font-bold">
              <a
                href={`tel:${COMPANY_DETAILS.contact.officeTel}`}
                className="py-2.5 px-3 rounded-sm bg-white border border-ivory-300 text-charcoal-900 flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-bronze-600" />
                <span>{COMPANY_DETAILS.contact.officeDisplay}</span>
              </a>
              <a
                href={COMPANY_DETAILS.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-sm bg-emerald-700 text-white flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="text-[11px] text-charcoal-600 flex items-center gap-1.5 pt-1">
              <Layers className="w-3.5 h-3.5 text-bronze-600 shrink-0" />
              <span>77 Wilmington Crescent, Lyndhurst, Johannesburg</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
