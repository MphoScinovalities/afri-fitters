# AFRI FITTERS
## Crafting Spaces. Creating Experiences.

Modern architectural digital showroom for **Afri Fitters** — a specialist carpentry, custom cabinetry, commercial shopfitting, and interior-fitting company serving residential, hospitality, retail, and commercial environments.

---

### 1. Brand & Design System

- **Positioning**: Precision carpentry, custom cabinetry, commercial reception counters, shopfitting, and architectural interior installations.
- **Colour Palette**:
  - Charcoal Black: `#0D0D0F` / `#151619`
  - Dark Architectural Slate: `#181A1F`
  - Warm White & Ivory: `#FAF7F2` / `#F4EFE6`
  - Natural Wood Tones: `#9B6B43` / `#684326`
  - Brushed Bronze & Copper Accents: `#C59B6D` / `#D8B48A` / `#B87333`
- **Typography**:
  - Editorial Display Serif: `Cormorant Garamond`
  - Architectural Sans-Serif: `Plus Jakarta Sans`
  - Technical Specification Monospace: `JetBrains Mono`

---

### 2. Core Website Architecture

1. **Architectural Hero (`#home`)**:
   - Full-viewport widescreen showcase featuring *"Crafting Spaces. Creating Experiences."*
   - Interactive material-spec scene switcher with GSAP Ken Burns motion (`prefers-reduced-motion` compliant).
2. **Featured Architectural Direction (`#featured`)**:
   - Asymmetric Bento showcase highlighting flagship reception, luxury residential kitchen, and hospitality banquette installations.
3. **About Afri Fitters (`#about`)**:
   - Split joinery visual composition and 4-step precision workflow (`Site Measure & Brief` → `Material & Joinery Spec` → `Workshop Fabrication` → `Precision Installation`).
4. **Specialist Services (`#services`)**:
   - Six interactive visual service divisions:
     1. Hospitality Fitting
     2. Residential Carpentry
     3. Commercial Shopfitting
     4. Reception & Front Desk Installations
     5. Custom Cabinetry & Joinery
     6. Specialised Interior Fittings
5. **Interactive Project Portfolio (`#portfolio`)**:
   - Filterable 24-piece digital showroom across *Hospitality Projects*, *Residential Projects*, *Shopping Centre Projects*, *Retail Installations*, *Reception Areas*, and *Custom Cabinetry*.
   - Full-screen keyboard-accessible Lightbox Modal (`←`, `→`, `Esc`) with material specs, scope highlights, and one-click enquiry pre-population.
6. **Why Choose Afri Fitters (`#why-us`)**:
   - Six craftsmanship pillars and multi-sector commercial & residential coverage.
7. **Validated Project Enquiry & WhatsApp Desk (`#contact`)**:
   - Client-side validated project quotation form generating unique enquiry reference codes (`AF-YYYY-XXXX`).
   - Configurable WhatsApp integration and contact placeholders (no fabricated phone numbers, emails, or addresses).

---

### 3. Configurable Contact & WhatsApp Setup

No unconfirmed company contact details are hardcoded. Configure official details via either method:

1. **Environment Variables (`.env`)**:
   Copy `.env.example` to `.env`:
   ```bash
   VITE_WHATSAPP_NUMBER=27820000000
   VITE_CONTACT_PHONE=+27 (0) 11 000 0000
   VITE_CONTACT_EMAIL=enquiries@afrifitters.co.za
   VITE_WORKSHOP_LOCATION=Johannesburg, South Africa
   VITE_ENQUIRY_WEBHOOK_URL=
   ```
2. **In-Browser Configuration Modal**:
   Click the **Configure** slider icon in the navigation bar or Contact section to test and save live WhatsApp/contact details in local storage.

---

### 4. Tech Stack & Commands

- **Framework**: React 19 + TypeScript 5 + Vite 6
- **Styling**: Tailwind CSS v4
- **Motion**: GSAP 3 + ScrollTrigger
- **Icons**: Lucide React
- **Asset Pipeline**: Sharp (`scripts/optimize-images.mjs` — 39 unique genuine Afri Fitters WebP photographs with zero image repetition)

```bash
# Install dependencies
npm.cmd install

# Start development server
npm.cmd run dev

# Build production bundle
npm.cmd run build

# Preview production bundle
npm.cmd run preview
```
