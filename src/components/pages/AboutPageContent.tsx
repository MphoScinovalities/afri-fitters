'use client';

import React from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  ShieldCheck,
  Target,
  Eye,
  Hammer,
  Clock,
  CheckCircle2,
  ExternalLink,
  Users,
} from 'lucide-react';
import { PageShell, useQuoteModal } from '@/components/layout/PageShell';
import { StaggerTextReveal } from '@/components/ui/StaggerTextReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CinematicImageReveal } from '@/components/ui/CinematicImageReveal';
import { Button } from '@/components/ui/Button';
import { ECOSYSTEM_PARTNERS } from '@/lib/constants';

const COMPANY_VALUES = [
  {
    code: '01',
    title: 'Dimensional Precision',
    description:
      'Every carcass, stone top, mitred return, and shadow gap is measured and fabricated to exact site tolerances.',
  },
  {
    code: '02',
    title: 'Material Integrity',
    description:
      'We specify commercial-grade moisture-resistant boards, kiln-dried hardwoods, architectural veneers, and durable hardware.',
  },
  {
    code: '03',
    title: 'Operational Reliability',
    description:
      'Clear communication, realistic workshop lead times, and disciplined on-site teams that respect your property and schedule.',
  },
  {
    code: '04',
    title: 'Functional Ergonomics',
    description:
      'Joinery designed around real-world operator workflow—concealed POS cabling, service hatches, ventilation, and storage efficiency.',
  },
  {
    code: '05',
    title: 'Single Accountability',
    description:
      'Coordinated fabrication across woodwork, countertops, glass display framing, and integrated LED channels.',
  },
  {
    code: '06',
    title: 'African Business Excellence',
    description:
      'Delivering contemporary South African commercial and residential craftsmanship built to endure heavy daily use.',
  },
];

const TEAM_DISCIPLINES = [
  {
    role: 'Estimating & Site Measurement',
    focus: 'Laser site surveys, spatial workflow diagnostics, material sample boards, and itemized Bills of Quantities.',
    placeholderNote: '[Lead Estimator Name & Profile Placeholder — Pending Confirmation]',
  },
  {
    role: 'Workshop Joinery & Cabinetmaking',
    focus: 'Precision panel cutting, CNC profiling, veneer matching, edge-banding, and full off-site trial assembly in Lyndhurst.',
    placeholderNote: '[Master Joiner / Workshop Lead Placeholder — Pending Confirmation]',
  },
  {
    role: 'On-Site Fitting & Handover Crew',
    focus: 'Phased commercial and residential installation, scribing, levelling, hardware calibration, and snag-free sign-off.',
    placeholderNote: '[Site Installation Supervisor Placeholder — Pending Confirmation]',
  },
];

function AboutBody() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <>
      {/* 1. Editorial Header */}
      <section className="pt-10 sm:pt-14 pb-16 sm:pb-20 bg-ivory-100 border-b border-ivory-300 architectural-grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-charcoal-500 mb-6">
            <Link href="/" className="hover:text-bronze-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
            <span className="text-bronze-600 uppercase tracking-wider">About AfriFitters</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-bronze-600 font-bold block">
                AfriSMME Hub Specialist Carpentry &amp; Fit-Out Division
              </span>

              <StaggerTextReveal
                as="h1"
                immediate
                className="text-4xl sm:text-5xl xl:text-[3.55rem] leading-[1.06] font-display font-bold text-charcoal-950 tracking-tight"
                lines={[
                  'Architectural Carpentry &',
                  <>
                    Turnkey{' '}
                    <span className="italic font-semibold text-bronze-600">
                      Interior Fitting.
                    </span>
                  </>,
                ]}
              />

              <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed max-w-2xl">
                Based at 77 Wilmington Crescent in Lyndhurst, Johannesburg, AfriFitters specialises in bespoke carpentry, custom cabinetry, commercial shopfitting, reception counters, and interior installations for hospitality, commercial, and residential clients.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Button
                  variant="primary"
                  size="md"
                  withArrow
                  onClick={() => openQuoteModal(null, null)}
                >
                  Request a Consultation
                </Button>
                <Button variant="secondary" size="md" href="/projects">
                  View Completed Work
                </Button>
              </div>
            </div>

            {/* Pure Unobstructed Photograph — Zero Writing Overlaid */}
            <div className="lg:col-span-5">
              <div className="bg-white p-2.5 border border-ivory-300 rounded-sm shadow-architectural">
                <CinematicImageReveal
                  src="/images/portfolio/rec-glass-display-lobby.webp"
                  alt="Custom walnut reception counter and wall-mounted framed glass display cabinetry"
                  aspectRatio="editorial"
                  priority
                  className="border-0 rounded-none"
                />
                <div className="pt-2.5 px-1 text-xs font-mono text-charcoal-600">
                  Custom Reception Joinery &amp; Framed Glass Cabinetry
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vision & Mission */}
      <section className="py-18 sm:py-24 bg-ivory-200 border-b border-ivory-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 sm:p-10 bg-white border border-ivory-300 rounded-sm float-card-shadow space-y-4">
            <div className="w-11 h-11 rounded-sm bg-bronze-100 border border-bronze-400 flex items-center justify-center text-bronze-700">
              <Eye className="w-5 h-5" />
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-bronze-600 font-bold block">
              Our Vision
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal-950">
              Setting the Benchmark for Commercial &amp; Residential Interior Fitting
            </h2>
            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              To be the trusted carpentry and interior-fitting partner of choice for hotels, restaurants, retail centres, corporate offices, and homeowners seeking enduring workmanship, modern architectural design, and accountable delivery.
            </p>
          </div>

          <div className="p-8 sm:p-10 bg-white border border-ivory-300 rounded-sm float-card-shadow space-y-4">
            <div className="w-11 h-11 rounded-sm bg-bronze-100 border border-bronze-400 flex items-center justify-center text-bronze-700">
              <Target className="w-5 h-5" />
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-bronze-600 font-bold block">
              Our Mission
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal-950">
              Precision Workshop Fabrication &amp; Seamless Site Execution
            </h2>
            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              To translate architectural briefs and client requirements into functional, precision-built cabinetry, counters, and interior installations—fabricated accurately off-site and fitted cleanly around our clients&apos; schedules.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Company Values */}
      <section className="py-20 sm:py-26 bg-ivory-100 border-b border-ivory-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Core Principles"
            title="Values That Govern Every"
            highlightedTitle="Installation."
            description="Our standards are grounded in measurable workshop craft, transparent quoting, and respect for every client environment."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_VALUES.map((val) => (
              <div
                key={val.code}
                className="p-7 bg-white border border-ivory-300 hover:border-bronze-500 rounded-sm float-card-shadow transition-colors"
              >
                <span className="font-mono text-xs font-bold text-bronze-600 tracking-widest block mb-3">
                  VALUE {val.code}
                </span>
                <h3 className="font-display text-2xl font-bold text-charcoal-950 mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Approach to Quality & Customer Satisfaction */}
      <section className="py-20 sm:py-26 bg-ivory-200 border-b border-ivory-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              badge="Quality Assurance"
              title="Our Approach to Quality &"
              highlightedTitle="Customer Satisfaction."
              description="Great joinery depends on what happens before an installation crew arrives on site."
              className="mb-2"
            />

            <div className="space-y-3.5">
              {[
                {
                  icon: Hammer,
                  title: 'Controlled Lyndhurst Workshop Pre-Assembly',
                  text: 'Units are cut, edge-banded, and test-fitted in our workshop to verify door reveals, drawer alignment, and stone/lighting tolerances prior to dispatch.',
                },
                {
                  icon: Clock,
                  title: 'Phased Commercial & Residential Scheduling',
                  text: 'For active restaurants, hotels, offices, and malls, we coordinate deliveries and on-site fitting during agreed windows to protect daily operations.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Structured Snag-Free Handover',
                  text: 'Every project concludes with hinge and runner calibration, surface cleaning, electrical cutout verification, and formal client sign-off.',
                },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.title}
                    className="p-5 bg-white border border-ivory-300 rounded-sm flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-sm bg-bronze-100 border border-bronze-400 flex items-center justify-center shrink-0 text-bronze-700">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-charcoal-950">
                        {row.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal-700 mt-1 leading-relaxed">
                        {row.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pure Unobstructed Photographs — Zero Writing on Pictures */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white p-2 border border-ivory-300 rounded-sm shadow-architectural">
              <CinematicImageReveal
                src="/images/portfolio/hosp-walnut-canteen-bar.webp"
                alt="Solid walnut waterfall hospitality bar and open wall shelving"
                aspectRatio="square"
                className="border-0 rounded-none"
              />
              <div className="pt-2 px-1 text-xs font-mono text-charcoal-600">
                Solid Walnut Waterfall Joinery
              </div>
            </div>
            <div className="bg-white p-2 border border-ivory-300 rounded-sm shadow-architectural">
              <CinematicImageReveal
                src="/images/services/service-cabinetry-pantry.webp"
                alt="Full-height walnut framed pantry cabinetry and integrated wine rack"
                aspectRatio="square"
                wipeDirection="left"
                className="border-0 rounded-none"
              />
              <div className="pt-2 px-1 text-xs font-mono text-charcoal-600">
                Precision Scribed Storage Cabinetry
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Team, Expertise & AfriSMME Hub Ecosystem */}
      <section className="py-20 sm:py-26 bg-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <SectionHeading
              badge="Team & Expertise"
              title="Multidisciplinary Craft &"
              highlightedTitle="Installation Specialists."
              description="Coordinated teams spanning technical site measurement, cabinetmaking, surface finishing, and site installation."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TEAM_DISCIPLINES.map((team) => (
                <div
                  key={team.role}
                  className="p-7 bg-white border border-ivory-300 rounded-sm float-card-shadow flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-sm bg-bronze-100 border border-bronze-400 flex items-center justify-center text-bronze-700">
                      <Users className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-charcoal-950">
                      {team.role}
                    </h3>
                    <p className="text-sm text-charcoal-700 leading-relaxed">
                      {team.focus}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-dashed border-bronze-300 text-[11px] font-mono text-charcoal-500">
                    {team.placeholderNote}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AfriSMME Hub Ecosystem Connection */}
          <div className="p-8 sm:p-10 bg-charcoal-950 text-ivory-50 rounded-sm border border-bronze-500/40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="font-mono text-xs uppercase tracking-widest text-bronze-300 font-bold">
                  Integrated Commercial Ecosystem
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory-50">
                  Part of the AfriSMME Hub Specialist Network
                </h2>
                <p className="text-sm text-ivory-200/80 leading-relaxed">
                  AfriFitters collaborates seamlessly alongside sister divisions across outdoor hospitality furnishings, timber restoration, commercial shade, and digital engineering—giving clients one accountable partner.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {ECOSYSTEM_PARTNERS.map((partner) => (
                    <a
                      key={partner.name}
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-sm bg-charcoal-900 hover:bg-bronze-400 text-ivory-100 hover:text-charcoal-950 border border-charcoal-750 text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{partner.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <Button
                  variant="primary"
                  size="lg"
                  withArrow
                  onClick={() => openQuoteModal(null, null)}
                >
                  Request a Project Quote
                </Button>
                <div className="flex items-center gap-2 text-xs font-mono text-ivory-300/75">
                  <CheckCircle2 className="w-4 h-4 text-bronze-400" />
                  <span>77 Wilmington Crescent, Lyndhurst, Johannesburg</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutPageContent() {
  return (
    <PageShell>
      <AboutBody />
    </PageShell>
  );
}
