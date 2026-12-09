'use client';

import React from 'react';
import Link from 'next/link';
import {
  PhoneCall,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { COMPANY_DETAILS, ECOSYSTEM_PARTNERS } from '@/lib/constants';
import { SERVICES_DATA } from '@/data/afriFittersData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ivory-200 border-t border-bronze-400/50 text-charcoal-900 pt-16 sm:pt-20 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-40 bg-gradient-to-b from-bronze-400/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-ivory-300">
          {/* Column 1 & 2: Brand & AfriSMME Hub Positioning */}
          <div className="lg:col-span-2 flex flex-col items-start pr-0 lg:pr-8">
            <Link
              href="/"
              className="mb-5 focus:outline-none focus:ring-2 focus:ring-bronze-400 rounded-sm"
            >
              <BrandLogo size="lg" />
            </Link>

            <p className="text-sm sm:text-base text-charcoal-700 font-normal leading-relaxed mb-6 max-w-md">
              AfriFitters delivers precision carpentry, custom cabinetry, commercial shopfitting, reception desks, and turnkey interior-fitting solutions across residential, hospitality, and commercial environments within the AfriSMME Hub ecosystem.
            </p>

            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-white border border-ivory-300 text-xs font-mono font-bold text-charcoal-900 shadow-sm">
                <Clock className="w-3.5 h-3.5 text-emerald-700" />
                Phased Installation Scheduling
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-white border border-ivory-300 text-xs font-mono font-bold text-charcoal-900 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-bronze-600" />
                Lyndhurst Workshop Fabricated
              </span>
            </div>
          </div>

          {/* Column 3: Core Services */}
          <div className="flex flex-col">
            <h3 className="text-xs uppercase tracking-widest text-bronze-600 font-extrabold mb-5 font-mono">
              Specialist Services
            </h3>
            <ul className="space-y-2.5 text-sm font-medium">
              {SERVICES_DATA.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={`/services#${srv.id}`}
                    className="text-charcoal-800 hover:text-bronze-600 transition-colors"
                  >
                    {srv.number}. {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Site Architecture & Ecosystem */}
          <div className="flex flex-col">
            <h3 className="text-xs uppercase tracking-widest text-bronze-600 font-extrabold mb-5 font-mono">
              Pages &amp; Ecosystem
            </h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link href="/" className="text-charcoal-800 hover:text-bronze-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-charcoal-800 hover:text-bronze-600 transition-colors">
                  About AfriFitters
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-charcoal-800 hover:text-bronze-600 transition-colors">
                  Projects &amp; Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogue"
                  className="text-bronze-700 font-bold hover:text-charcoal-950 transition-colors"
                >
                  Master Catalogue (93 Photos)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-charcoal-800 hover:text-bronze-600 transition-colors">
                  Request a Quote / Contact
                </Link>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-ivory-300">
              <h4 className="text-[11px] uppercase tracking-widest text-bronze-600 font-extrabold mb-2.5 font-mono">
                AfriSMME Hub Divisions
              </h4>
              <ul className="space-y-1.5 text-xs font-medium">
                {ECOSYSTEM_PARTNERS.slice(0, 4).map((partner) => (
                  <li key={partner.name}>
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal-700 hover:text-bronze-600 inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{partner.name}</span>
                      <ExternalLink className="w-3 h-3 text-bronze-500" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 5: Direct Contact & Headquarters */}
          <div className="flex flex-col">
            <h3 className="text-xs uppercase tracking-widest text-bronze-600 font-extrabold mb-5 font-mono">
              Workshop &amp; Enquiries
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <PhoneCall className="w-4 h-4 text-bronze-600 shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] text-charcoal-500 font-bold uppercase tracking-wider">
                    Landline &amp; Direct Call
                  </p>
                  <a
                    href={`tel:${COMPANY_DETAILS.contact.officeTel}`}
                    className="text-charcoal-950 font-mono font-bold hover:text-bronze-600 block"
                  >
                    {COMPANY_DETAILS.contact.officeDisplay}
                  </a>
                  <a
                    href={`tel:${COMPANY_DETAILS.contact.mobileTel}`}
                    className="text-charcoal-700 text-xs font-mono font-semibold hover:text-bronze-600 block"
                  >
                    {COMPANY_DETAILS.contact.mobileDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] text-charcoal-500 font-bold uppercase tracking-wider">
                    WhatsApp Project Desk
                  </p>
                  <a
                    href={COMPANY_DETAILS.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 font-mono font-bold hover:underline text-xs"
                  >
                    Chat on WhatsApp ({COMPANY_DETAILS.contact.mobileDisplay})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-bronze-600 shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] text-charcoal-500 font-bold uppercase tracking-wider">
                    Quotations &amp; Drawings
                  </p>
                  <a
                    href={`mailto:${COMPANY_DETAILS.contact.email}`}
                    className="text-charcoal-950 font-semibold hover:text-bronze-600 break-all text-xs sm:text-sm"
                  >
                    {COMPANY_DETAILS.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-bronze-600 shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] text-charcoal-500 font-bold uppercase tracking-wider">
                    Workshop &amp; Headquarters
                  </p>
                  <a
                    href={COMPANY_DETAILS.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm text-charcoal-900 hover:text-bronze-600 font-medium leading-relaxed block"
                  >
                    77 Wilmington Crescent, Lyndhurst, Johannesburg
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-medium text-charcoal-700">
          <p>
            &copy; {currentYear} AfriFitters — Part of the{' '}
            <span className="font-bold text-charcoal-950">AfriSMME Hub</span> Ecosystem. Digital &amp; Technology Partner —{' '}
            <a
              href="https://scinovalities.co.za/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal-950 font-bold hover:text-bronze-600 transition-colors underline underline-offset-2 decoration-bronze-400"
            >
              Scinovalities
            </a>
            .
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link href="/sitemap.xml" className="text-charcoal-700 hover:text-bronze-600">
              Sitemap
            </Link>
            <span className="text-ivory-400">|</span>
            <span className="text-bronze-600 font-mono font-bold">
              Crafting Spaces. Creating Experiences.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
