'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, CheckCircle2, ArrowUpRight, Layers } from 'lucide-react';
import { PageShell, useQuoteModal } from '@/components/layout/PageShell';
import { StaggerTextReveal } from '@/components/ui/StaggerTextReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CinematicImageReveal } from '@/components/ui/CinematicImageReveal';
import { Button } from '@/components/ui/Button';
import { JOINERY_SPEC_CATALOGUE, SERVICES_DATA } from '@/data/afriFittersData';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ContactSection } from '@/components/sections/ContactSection';

const SERVICE_BENEFITS: Record<string, string[]> = {
  'hospitality-fitting': [
    'Engineered for continuous guest turnover, spill resistance, and acoustic dining comfort.',
    'Integrated concealed LED accent channels and plinth guest charging outlets.',
    'Phased installation windows protecting restaurant covers and hotel check-in operations.',
  ],
  'residential-carpentry': [
    'Ceiling-scribed wardrobes and handleless kitchen layouts maximizing usable home storage.',
    'Soft-close European hinges, full-extension drawer runners, and mitered quartz peninsulas.',
    'Clean off-site workshop fabrication minimizing dust and disruption inside your home.',
  ],
  'commercial-shopfitting': [
    'High-impact commercial boards and solid surfaces built for heavy shopping centre foot traffic.',
    'Seamless POS terminal, display refrigeration, and cable management integration.',
    'Coordinated tenant fit-out execution aligned with centre management schedules.',
  ],
  'reception-installations': [
    'Commanding architectural first impression tailored to your corporate or hospitality brand.',
    'Ergonomic split-level transaction risers with concealed operator wiring and lockable pedestals.',
    'Custom curved, fluted timber, stone, and backlit fascia fabrication capabilities.',
  ],
  'custom-cabinetry-joinery': [
    'Wall-to-wall boardroom credenzas, framed glass vitrines, and corporate pause-area stations.',
    'Ventilated appliance housings, bookmatched veneers, and precision 45-degree timber screens.',
    'Modular or fully bespoke dimensions tailored to exact architectural elevations.',
  ],
  'specialised-interior-fittings': [
    'Integrated 24V linear LED diffuser troughs, coffered ceiling bulkheads, and acoustic slat walls.',
    'Heavy-duty numbered commercial locker banks and cantilevered hardwood benching.',
    'Single-contractor coordination between timber joinery, glazing, steel accents, and lighting.',
  ],
};

function ServicesBody() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <>
      {/* 1. Editorial Header */}
      <section className="pt-10 sm:pt-14 pb-16 bg-ivory-100 border-b border-ivory-300 architectural-grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-charcoal-500 mb-6">
            <Link href="/" className="hover:text-bronze-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
            <span className="text-bronze-600 uppercase tracking-wider">Our Services</span>
          </div>

          <div className="max-w-3xl space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-bronze-600 font-bold block">
              Turnkey Carpentry, Joinery &amp; Shopfitting
            </span>

            <StaggerTextReveal
              as="h1"
              immediate
              className="text-4xl sm:text-5xl xl:text-[3.55rem] leading-[1.06] font-display font-bold text-charcoal-950 tracking-tight"
              lines={[
                'Six Specialist Divisions.',
                <>
                  One{' '}
                  <span className="italic font-semibold text-bronze-600">
                    Craftsmanship Standard.
                  </span>
                </>,
              ]}
            />

            <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed">
              Explore our complete carpentry, custom cabinetry, reception desk, hospitality, and commercial shopfitting capabilities. Every commission is custom-measured, workshop-fabricated in Lyndhurst, and professionally fitted on site.
            </p>

            {/* Quick Jump Anchor Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {SERVICES_DATA.map((srv) => (
                <a
                  key={srv.id}
                  href={`#${srv.id}`}
                  className="px-3.5 py-2 rounded-sm bg-white hover:bg-bronze-100 border border-ivory-300 hover:border-bronze-400 text-xs font-mono font-bold text-charcoal-900 transition-colors"
                >
                  {srv.number}. {srv.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dedicated Full-Depth Service Sections — Zero Writing on Any Picture */}
      <div className="divide-y divide-ivory-300">
        {SERVICES_DATA.map((service, idx) => {
          const isEven = idx % 2 === 0;
          const benefits = SERVICE_BENEFITS[service.id] || [];

          return (
            <section
              key={service.id}
              id={service.id}
              className={`py-20 sm:py-26 scroll-mt-24 ${
                isEven ? 'bg-ivory-100' : 'bg-ivory-200'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Pure Unobstructed Photograph Column — ZERO Writing on Picture */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="bg-white p-2.5 sm:p-3 border border-ivory-300 rounded-sm shadow-architectural">
                      <CinematicImageReveal
                        src={service.image}
                        alt={service.title}
                        aspectRatio="editorial"
                        wipeDirection={isEven ? 'up' : 'left'}
                        className="border-0 rounded-none"
                      />
                      <div className="pt-2.5 px-1 flex items-center justify-between text-xs font-mono text-charcoal-600">
                        <span>Division {service.number} Showcase</span>
                        <span>{service.portfolioCategory}</span>
                      </div>
                    </div>
                  </div>

                  {/* Detailed Service Content Column */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-0.5 rounded-sm bg-bronze-100 border border-bronze-400 font-mono text-xs font-bold text-bronze-700">
                        DIVISION {service.number}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-widest text-charcoal-500 font-bold">
                        {service.portfolioCategory}
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-bold text-charcoal-950 leading-[1.08]">
                      {service.title}
                    </h2>

                    <p className="text-base text-charcoal-700 leading-relaxed">
                      {service.tagline}
                    </p>

                    {/* Deliverables & Applications */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-5 bg-white border border-ivory-300 rounded-sm space-y-2.5">
                        <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-bronze-700">
                          Scope &amp; Deliverables
                        </h3>
                        <ul className="space-y-1.5">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs sm:text-[13px] text-charcoal-900 font-medium"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-bronze-500 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-5 bg-white border border-ivory-300 rounded-sm space-y-2.5">
                        <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-bronze-700">
                          Key Benefits
                        </h3>
                        <ul className="space-y-2">
                          {benefits.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-xs text-charcoal-700 leading-relaxed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-ivory-300 rounded-sm text-xs sm:text-sm text-charcoal-800">
                      <strong className="font-mono uppercase text-xs tracking-wider text-charcoal-950 mr-2">
                        Target Applications:
                      </strong>
                      {service.bestFor}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Button
                        variant="primary"
                        size="md"
                        withArrow
                        onClick={() => openQuoteModal(service.title, null)}
                      >
                        Request {service.title} Quote
                      </Button>

                      <Button variant="secondary" size="md" href="/catalogue">
                        Browse Catalogue Examples
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 3. Technical Specification Baseline Table */}
      <section className="py-20 bg-charcoal-950 text-ivory-100 border-y border-bronze-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            badge="Architect & QS Schedules"
            title="Standard Joinery Specification"
            highlightedTitle="Systems."
            description="Reference baselines fabricated at our Lyndhurst workshop—customizable to any architectural drawing or site dimension."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {JOINERY_SPEC_CATALOGUE.map((spec) => (
              <div
                key={spec.id}
                className="p-6 rounded-sm bg-charcoal-900 border border-charcoal-750 hover:border-bronze-400 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="px-2.5 py-0.5 rounded-sm bg-charcoal-950 border border-bronze-400/40 font-bold text-bronze-300">
                      {spec.modelCode}
                    </span>
                    <span className="text-ivory-300/70">Lead Time: {spec.leadTime}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-ivory-50">
                    {spec.name}
                  </h3>

                  <div className="text-xs text-ivory-200/80 space-y-1.5 pt-2 border-t border-charcoal-800">
                    <div>
                      <strong className="text-bronze-300">Dimensions:</strong>{' '}
                      {spec.dimensions}
                    </div>
                    <div>
                      <strong className="text-bronze-300">Substrate &amp; Finish:</strong>{' '}
                      {spec.substrateAndFinish}
                    </div>
                    <div>
                      <strong className="text-bronze-300">Hardware &amp; Lighting:</strong>{' '}
                      {spec.hardwareAndLighting}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-charcoal-800 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-ivory-300/65">
                    <Layers className="w-3.5 h-3.5 text-bronze-400" />
                    <span>{spec.status}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal(spec.division, {
                        id: spec.modelCode,
                        name: `${spec.modelCode} — ${spec.name}`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-bronze-400 hover:bg-bronze-300 text-charcoal-950 text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Specify in Quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our 5-Step Process & Direct Enquiry */}
      <ProcessSection />
      <ContactSection />
    </>
  );
}

export function ServicesPageContent() {
  return (
    <PageShell>
      <ServicesBody />
    </PageShell>
  );
}
