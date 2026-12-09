import React from 'react';
import { PageShell } from '@/components/layout/PageShell';
import { HeroSection } from '@/components/sections/HeroSection';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { GsapShowcaseSection } from '@/components/sections/GsapShowcaseSection';
import { WhyChooseSection } from '@/components/sections/WhyChooseSection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <PageShell>
      {/* 1. Architectural Split Hero (GSAP Shutter Unveil + Ken-Burns + Masked Text Reveal — Zero Writing on Pictures) */}
      <HeroSection />

      {/* 2. Precision Telemetry Strip (GSAP ScrollTrigger Counters) */}
      <section
        aria-label="AfriFitters Operational Metrics"
        className="py-12 sm:py-14 bg-ivory-100 border-b border-ivory-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <AnimatedCounter
            value="6"
            label="Specialist Divisions"
            sub="Hospitality, Residential, Shopfitting, Reception, Cabinetry & Specialised"
          />
          <AnimatedCounter
            value="93"
            label="Catalogue Installations"
            sub="Complete photographic archive available in our Master Catalogue"
          />
          <AnimatedCounter
            value="5"
            label="Stage Quality Protocol"
            sub="Site measure, specification, Lyndhurst fabrication, fitting & handover"
          />
          <AnimatedCounter
            value="100%"
            label="Custom-Measured Joinery"
            sub="Built around your exact architectural floorplan and workflow"
          />
        </div>
      </section>

      {/* 3. Featured Services (GSAP Dual-Curtain Image Unveils — Zero Writing on Pictures) */}
      <ServicesSection />

      {/* 4. Company Introduction (GSAP Multi-Plane Opposing Parallax — Zero Writing on Pictures) */}
      <AboutSection />

      {/* 5. Kinetic Gallery & 93-Piece Catalogue Preview (GSAP Dual-Rail Velocity-Reactive Filmstrip) */}
      <GsapShowcaseSection />

      {/* 6. Why Choose AfriFitters & Single-Accountability Matrix */}
      <WhyChooseSection />

      {/* 7. Featured Projects & Completed Work (GSAP Pinned Horizontal Exhibition) */}
      <FeaturedProjectsSection />

      {/* 8. Our 5-Step Process (GSAP Scroll-Drawn Blueprint Timeline) */}
      <ProcessSection />

      {/* 9. Client Testimonials (Honest Structured Placeholders per Governance Rules) */}
      <TestimonialsSection />

      {/* 10. Direct Contact CTA & Validated Enquiry Form */}
      <ContactSection />
    </PageShell>
  );
}
