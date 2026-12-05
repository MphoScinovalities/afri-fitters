import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';

const require = createRequire(import.meta.url);
let sharp;
try {
  sharp = require('sharp');
} catch {
  sharp = require('c:/Users/mphod/Desktop/Git/ventaxis-solutions/node_modules/sharp');
}

const SRC_ARCHIVE = 'c:/Users/mphod/Desktop/Afrismme/afri fitters';
const OUT_ROOT = 'c:/Users/mphod/Desktop/Git/afri-fitters/public/images';

const ASSETS = [
  // === 4 HERO SLIDES (100% Genuine Landscape Photos from Afri Fitters Folder) ===
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.45.jpeg'), // #39 1600x1200
    dest: 'hero/hero-curved-reception.webp',
    maxWidth: 1600,
    quality: 88,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.54 (2).jpeg'), // #53 1600x1200
    dest: 'hero/hero-illuminated-island.webp',
    maxWidth: 1600,
    quality: 88,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.51.jpeg'), // #49 1600x1200
    dest: 'hero/hero-hospitality-dining.webp',
    maxWidth: 1600,
    quality: 88,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.25.jpeg'), // #09 1320x990
    dest: 'hero/hero-luxury-kitchen.webp',
    maxWidth: 1600,
    quality: 88,
  },

  // === 3 FEATURED HOMEPAGE HIGHLIGHTS (Genuine Afri Fitters Photos) ===
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.45 (1).jpeg'), // #38
    dest: 'featured/featured-curved-fluted-desk.webp',
    maxWidth: 1400,
    quality: 86,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.50.jpeg'), // #48
    dest: 'featured/featured-hospitality-banquettes.webp',
    maxWidth: 1400,
    quality: 86,
    cropBottomPct: 0.1,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.40 (2).jpeg'), // #29
    dest: 'featured/featured-boardroom-wall.webp',
    maxWidth: 1500,
    quality: 86,
  },

  // === 2 ABOUT US CRAFTSMANSHIP PHOTOS ===
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.20 (1).jpeg'), // #00
    dest: 'about/about-atrium-bar.webp',
    maxWidth: 1200,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.44 (1).jpeg'), // #36
    dest: 'about/about-fluted-planter.webp',
    maxWidth: 1200,
    quality: 85,
  },

  // === 6 SERVICES CARDS (100% Genuine Afri Fitters Photos) ===
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.28 (1).jpeg'), // #11
    dest: 'services/service-hospitality-bar.webp',
    maxWidth: 1200,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.21.jpeg'), // #02
    dest: 'services/service-residential-peninsula.webp',
    maxWidth: 1320,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.44.jpeg'), // #37
    dest: 'services/service-commercial-shopfitting.webp',
    maxWidth: 1500,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.35.jpeg'), // #22
    dest: 'services/service-reception-backlit.webp',
    maxWidth: 1400,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.23 (1).jpeg'), // #05
    dest: 'services/service-cabinetry-pantry.webp',
    maxWidth: 1200,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.43.jpeg'), // #35
    dest: 'services/service-specialised-fluted.webp',
    maxWidth: 1200,
    quality: 85,
  },

  // === 24 PORTFOLIO GALLERY ITEMS (6 Categories x 4 Unique Genuine Photos Each) ===
  // 1. Hospitality Projects (4)
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.22 (1).jpeg'), // #03
    dest: 'portfolio/hosp-bulkhead-banquette.webp',
    maxWidth: 1500,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.43 (1).jpeg'), // #34
    dest: 'portfolio/hosp-fluted-lounge.webp',
    maxWidth: 1280,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.13.03 (1).jpeg'), // #68
    dest: 'portfolio/hosp-striped-pos-counter.webp',
    maxWidth: 1500,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.57 (3).jpeg'), // #58
    dest: 'portfolio/hosp-walnut-canteen-bar.webp',
    maxWidth: 1280,
    quality: 85,
  },

  // 2. Residential Projects (4)
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.58.jpeg'), // #60
    dest: 'portfolio/res-wardrobe-cupboards.webp',
    maxWidth: 1200,
    quality: 85,
    cropBottomPct: 0.12,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.25 (1).jpeg'), // #08
    dest: 'portfolio/res-floating-workstation.webp',
    maxWidth: 1200,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.54.jpeg'), // #54
    dest: 'portfolio/res-oak-breakfast-kitchen.webp',
    maxWidth: 1500,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.30 (1).jpeg'), // #13
    dest: 'portfolio/res-scullery-cabinetry.webp',
    maxWidth: 1500,
    quality: 85,
  },

  // 3. Shopping Centre Projects (4)
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.15.36 (1).jpeg'), // #81
    dest: 'portfolio/mall-cinema-tickets.webp',
    maxWidth: 1280,
    quality: 86,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.15.36.jpeg'), // #82
    dest: 'portfolio/mall-concourse-kiosks.webp',
    maxWidth: 1280,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.15.39 (1).jpeg'), // #90
    dest: 'portfolio/mall-cinema-snacks.webp',
    maxWidth: 1280,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.54 (1).jpeg'), // #52
    dest: 'portfolio/mall-qsr-service-counter.webp',
    maxWidth: 1500,
    quality: 85,
  },

  // 4. Retail Installations (4)
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.52.jpeg'), // #51
    dest: 'portfolio/retail-curved-counter.webp',
    maxWidth: 1500,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.15.37 (1).jpeg'), // #83
    dest: 'portfolio/retail-lodge-boutique.webp',
    maxWidth: 1280,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.13.00.jpeg'), // #63
    dest: 'portfolio/retail-gelato-vitrine.webp',
    maxWidth: 1500,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.20.jpeg'), // #01
    dest: 'portfolio/retail-cafe-banquette.webp',
    maxWidth: 1500,
    quality: 85,
  },

  // 5. Reception Areas (4)
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.13.09.jpeg'), // #79
    dest: 'portfolio/rec-glass-display-lobby.webp',
    maxWidth: 1500,
    quality: 86,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.13.05.jpeg'), // #72
    dest: 'portfolio/rec-illuminated-club-desk.webp',
    maxWidth: 1500,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.22.jpeg'), // #04
    dest: 'portfolio/rec-executive-long-desk.webp',
    maxWidth: 1500,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.13.06.jpeg'), // #74
    dest: 'portfolio/rec-bolstered-curve-desk.webp',
    maxWidth: 1200,
    quality: 85,
  },

  // 6. Custom Cabinetry (4)
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.30.jpeg'), // #14
    dest: 'portfolio/cab-office-coffee-station.webp',
    maxWidth: 1500,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.40 (1).jpeg'), // #28
    dest: 'portfolio/cab-slatted-booth-pods.webp',
    maxWidth: 1200,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.13.06 (1).jpeg'), // #73
    dest: 'portfolio/cab-commercial-lockers.webp',
    maxWidth: 1200,
    quality: 85,
  },
  {
    src: path.join(SRC_ARCHIVE, 'WhatsApp Image 2026-12-04 at 12.12.23.jpeg'), // #06
    dest: 'portfolio/cab-diagonal-slat-screen.webp',
    maxWidth: 1200,
    quality: 85,
  },
];

async function run() {
  // Wipe public/images cleanly so zero AI images remain
  if (fs.existsSync(OUT_ROOT)) {
    fs.rmSync(OUT_ROOT, { recursive: true, force: true });
  }
  fs.mkdirSync(OUT_ROOT, { recursive: true });

  const seenSrc = new Set();
  for (const item of ASSETS) {
    if (seenSrc.has(item.src)) {
      throw new Error(`Duplicate source image detected: ${item.src}`);
    }
    seenSrc.add(item.src);
  }

  let totalBytes = 0;
  for (const item of ASSETS) {
    const outPath = path.join(OUT_ROOT, item.dest);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    let pipeline = sharp(item.src).rotate();
    const meta = await pipeline.metadata();

    if (item.cropBottomPct && meta.width && meta.height) {
      const keepHeight = Math.round(meta.height * (1 - item.cropBottomPct));
      pipeline = pipeline.extract({
        left: 0,
        top: 0,
        width: meta.width,
        height: keepHeight,
      });
    }

    const info = await pipeline
      .resize({ width: item.maxWidth, withoutEnlargement: true })
      .webp({ quality: item.quality, effort: 5 })
      .toFile(outPath);

    totalBytes += info.size;
    console.log(`✓ ${item.dest} (${info.width}x${info.height}, ${(info.size / 1024).toFixed(1)} KB)`);
  }

  console.log(`\nSuccessfully optimised ${ASSETS.length} genuine Afri Fitters images (${(totalBytes / 1024 / 1024).toFixed(2)} MB total).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
