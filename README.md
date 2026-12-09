# AfriFitters — Precision Carpentry, Custom Cabinetry & Commercial Interior Fitting

> **Part of the AfriSMME Hub Commercial Ecosystem**  
> Built on the AfriSMME Hub & Cane Africa architectural Next.js 14 standard (`Next.js 14 App Router` + `TypeScript 5` + `Tailwind CSS 3.4` + `GSAP 3 & ScrollTrigger`).

---

## Company Contact & Workshop Headquarters

- **Brand:** AfriFitters (*AfriSMME Hub Specialist Division*)
- **Workshop & Headquarters:** `77 Wilmington Crescent, Lyndhurst, Johannesburg, Gauteng, 2192, South Africa`
- **Landline:** `011 346 5018` (`+27113465018`)
- **Call & WhatsApp Desk:** `083 432 8394` (`+27834328394`)
- **Email:** `info@afrismmehub.co.za`

---

## Multi-Page Architecture

- **`/` (`src/app/page.tsx`):** Home — Split Architectural Hero, Operational Telemetry, 6 Featured Services, Multi-Plane Parallax Company Introduction, Dual-Rail Kinetic Gallery, Why Choose AfriFitters & Single-Accountability Matrix, Pinned Horizontal Projects Exhibition, 5-Step Process Blueprint, Client Testimonials (structured governance placeholders), and Contact CTA.
- **`/about` (`src/app/about/page.tsx`):** About Us — Company Background, Vision & Mission, 6 Core Values, Approach to Quality, Team & Expertise, and AfriSMME Hub Ecosystem Integration.
- **`/services` (`src/app/services/page.tsx`):** Services — Full-depth sections for all 6 Carpentry & Interior-Fitting Divisions, Benefits, Applications, Architect/QS Technical Spec Schedules (`AF-REC-01`..`AF-COM-08`), and Process.
- **`/projects` (`src/app/projects/page.tsx`):** Projects / Portfolio — Structural Carcass-to-Handover Progression Plates, 24-Project Filterable Gallery, and Full-Resolution Lightbox Modal.
- **`/catalogue` (`src/app/catalogue/page.tsx`):** Master Product & Photo Catalogue — Complete **93-photograph archive (`CAT-001`..`CAT-093`)** with instant search, division filters, 3 view modes (*Grid*, *Large*, *QS Index*), Lightbox, and Multi-Item Quote Shortlist.
- **`/contact` (`src/app/contact/page.tsx`):** Contact — Validated Enquiry Form, 4-Step BOQ Specification Wizard, WhatsApp Dispatch, and Service Coverage Hubs.
- **`/sitemap.xml` & `/robots.txt`:** Native Next.js SEO metadata routes (`src/app/sitemap.ts`, `src/app/robots.ts`).

---

## Visual & Animation Principles

1. **Zero Writing on Photographs:** Every photograph across the Hero, Services, Projects, Kinetic Filmstrips, Lightboxes, and 93-Piece Catalogue renders 100% unobstructed without overlaid text, badges, or dark scrims.
2. **8 Cinematic GSAP (`gsap` + `ScrollTrigger`) Animations** (with full `prefers-reduced-motion` accessibility compliance):
   1. Dual-Blade Architectural Shutter Unveil + Ken-Burns Lens Push + Live Timeline Scrubber (`HeroSection.tsx`)
   2. Masked Line-by-Line Editorial Typography Stagger (`StaggerTextReveal.tsx`)
   3. Dual-Curtain Wipe & Counter-Scale Image Unveil (`CinematicImageReveal.tsx`)
   4. Scroll-Triggered Precision Telemetry Counters & Hairline Sweep (`AnimatedCounter.tsx`)
   5. Multi-Plane Opposing Scroll-Scrubbed Parallax (`AboutSection.tsx`)
   6. Dual-Rail Velocity-Reactive Infinite Architectural Filmstrip (`GsapShowcaseSection.tsx`)
   7. ScrollTrigger Pinned Horizontal Projects Exhibition (`FeaturedProjectsSection.tsx`)
   8. Scroll-Drawn Blueprint Process Timeline + Cursor-Magnetic Micro-Interactions (`ProcessSection.tsx`, `Button.tsx`)

---

## Development & Build Commands

```bash
# Install dependencies
npm install

# Re-master all 93 HD WebP photographs
npm run optimize-images

# Run local Next.js development server
npm run dev

# Build production Next.js bundle
npm run build

# Start production server
npm run start
```
