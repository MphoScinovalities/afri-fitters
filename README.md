# AFRI FITTERS — Bespoke Carpentry, Cabinetry & Commercial Interior Fitting Platform

**Tagline:** *Crafting Spaces. Creating Experiences.*

A modern, agency-grade digital showroom, 93-piece master product catalogue, POPIA-compliant commercial quotation wizard, and internal Bill-of-Quantities (BOQ) operations portal built for **Afri Fitters (Pty) Ltd**.

---

## Canonical Company Details

- **Brand / Entity:** AFRI FITTERS (`Afri Fitters (Pty) Ltd`)
- **Physical Workshop & Head Office:** `77 Wilmington Crescent, Lyndhurst, Johannesburg, Gauteng, 2192, South Africa`
- **Landline:** `011 346 5018` (`+27113465018`)
- **Direct Call / WhatsApp Desk:** `083 432 8394` (`+27834328394`)
- **Email:** `info@afrismmehub.co.za`

*(All corporate contact details are centralized in `src/lib/constants.ts` and editable at runtime via **Admin Management → Company Config**.)*

---

## Core Architecture & Features

1. **10-Slide GSAP Architectural Hero & Thumbnail Scrubber (`src/components/sections/HeroSection.tsx`)**
   - Hardware-accelerated GSAP zoom & crossfade hero with top application badges and an interactive 10-slide thumbnail scrubber (`01`–`10`).
2. **GSAP Dual-Rail Kinetic Architectural Gallery (`src/components/sections/GsapShowcaseSection.tsx`)**
   - Opposing continuous GSAP motion rails showcasing 16 additional unique joinery installations with smooth `timeScale` hover-pause, manual play/pause toggle, and direct Catalogue jump links.
3. **Full 93-Piece Master Product & Installation Catalogue Page (`src/components/catalogue/CataloguePage.tsx` / `#catalogue`)**
   - Includes **all 93 genuine photographs** (`CAT-001` through `CAT-093`) from the Afri Fitters archive, studio-cleaned, perimeter-cropped, bilateral-denoised, filmic tone-balanced, and mastered to high-definition WebP.
   - Real-time search, category filters with live counts, 3 layout modes (**Architectural Grid**, **Large Editorial Plates**, **QS Spec Index**), Print/PDF Catalogue support, full-screen HD Lightbox, and a **Multi-Item BOQ Shortlist Dock**.
4. **6 Specialist Carpentry & Shopfitting Divisions + Expandable QS Technical Schedules**
   - Hospitality Fitting, Residential Carpentry, Commercial Shopfitting, Reception & Front Desk Installations, Custom Cabinetry & Joinery, and Specialised Interior Fittings, paired with an expandable 8-system specification schedule (`AF-REC-01`..`AF-COM-08`).
5. **4-Step POPIA-Compliant Quote Wizard & WhatsApp Dispatch (`src/components/quote/`)**
   - Captures Gauteng municipal region, facility profile, joinery categories, finish specifications, laser site-measure scheduling, drawing file references, and POPIA Act No. 4 of 2013 consent, issuing a formal `AFR-2026-XXXX` reference.
6. **Corporate Brand Identity Kit & Admin Operations / BOQ Costing Portal (`src/components/brand/`, `src/components/admin/`)**
   - Vector logo suite, copyable HEX swatches, typography guide, lead status management, dynamic ZAR BOQ Quotation Builder with automatic **15% South African VAT** and **50% / 30% / 20%** fabrication milestones, maintenance SLAs, and live Company Configuration.

---

## Tech Stack & Commands

- **Framework:** React 19 + TypeScript 5 + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion:** GSAP 3 + ScrollTrigger
- **Icons:** Lucide React
- **Image Mastering Pipeline:** Node.js + Sharp (`scripts/optimize-images.mjs`)

```bash
# Install dependencies
npm install

# Re-run HD image cleaning & WebP mastering pipeline
node scripts/optimize-images.mjs

# Start local dev server
npm run dev

# Type-check and build production bundle
npm run build

# Preview production build
npm run preview
```
