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
2. **8 Cinematic GSAP Animations Inside the Hero Section (`HeroSection.tsx`) + Full-Site ScrollTrigger Suite** (with `prefers-reduced-motion` accessibility compliance):
   - **Hero Animation 01:** 5-Blade Vertical Timber Louver Shutter Choreography (opening unveil, Slide 01 transition & manual replay)
   - **Hero Animation 02:** Diagonal Architectural Polygon Wipe + Upward Crane Pan (Slide 02)
   - **Hero Animation 03:** Center-Split Cabinet Door Aperture + Lateral Tracking Glide (Slide 03)
   - **Hero Animation 04:** Architectural Framing Iris Expand + Focus Contrast Pull (Slide 04)
   - **Hero Animation 05:** Champagne-Bronze Light Blade Sweep + Outgoing Depth Recede (Slide 05)
   - **Hero Animation 06:** Floor-to-Ceiling Rising Elevation Wipe + Ceiling Tilt (Slide 06)
   - **Hero Animation 07:** 4-Slat Horizontal Venetian Shutter Choreography (Slide 07)
   - **Hero Animation 08:** Top-Down Horizon Curtain Settle (Slide 08), layered with Continuous Camera Dolly-Pan, Slide-Synced 3D Masked Word Roll (`For Corporate Receptions.`..`For Sculpted Front Desks.`), Animated SVG Drafting Corner Reticles, Cursor-Reactive 3D Perspective Stage (`gsap.quickTo`), Dual Timeline Progress Bars, and `ScrollTrigger` Multi-Plane Hero Parallax
   - **Site-Wide ScrollTrigger Suite:** Masked Editorial Typography (`StaggerTextReveal.tsx`), Dual-Curtain Image Unveils (`CinematicImageReveal.tsx`), Telemetry Counters (`AnimatedCounter.tsx`), Dual-Plane Parallax (`AboutSection.tsx`), Velocity-Reactive Kinetic Filmstrip (`GsapShowcaseSection.tsx`), Pinned Horizontal Projects Exhibition (`FeaturedProjectsSection.tsx`), and Scroll-Drawn Blueprint Process Line (`ProcessSection.tsx`)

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
