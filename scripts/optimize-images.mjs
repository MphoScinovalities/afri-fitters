import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import fs from 'fs';
import path from 'path';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const SRC_ARCHIVE =
  process.env.AFRI_SOURCE_ARCHIVE || path.join(PROJECT_ROOT, 'assets', 'raw_archive');
const SRC_RETOUCHED = path.join(PROJECT_ROOT, 'assets', 'retouched_masters');
const OUT_ROOT = path.join(PROJECT_ROOT, 'public', 'images');

/**
 * Edge-preserving 3x3 bilateral denoise + adaptive filmic tone recovery
 * Removes WhatsApp 8x8 JPEG mosquito noise & shadow grain while keeping woodgrain & joinery seams crisp.
 */
function enhanceRawRgbBuffer(data, width, height, channels, isAlreadyRetouched) {
  const out = Buffer.allocUnsafe(data.length);

  const hist = new Uint32Array(256);
  let samples = 0;
  for (let i = 0; i < data.length; i += channels * 4) {
    const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
    hist[Math.min(255, Math.max(0, lum))]++;
    samples++;
  }

  let acc = 0;
  let p2 = 0,
    p50 = 128,
    p99 = 255;
  for (let v = 0; v < 256; v++) {
    acc += hist[v];
    if (acc <= samples * 0.015) p2 = v;
    if (acc <= samples * 0.5) p50 = v;
    if (acc <= samples * 0.992) p99 = v;
  }

  const blackPoint = isAlreadyRetouched ? Math.min(p2 * 0.35, 8) : Math.min(p2 * 0.65, 16);
  const whitePoint = isAlreadyRetouched ? Math.max(p99, 248) : Math.max(p99, 240);
  const span = Math.max(120, whitePoint - blackPoint);

  const targetGamma = isAlreadyRetouched
    ? 1.0
    : p50 < 95
      ? 0.88
      : p50 < 115
        ? 0.94
        : 0.98;

  const toneLut = new Float32Array(256);
  const contrastStrength = isAlreadyRetouched ? 0.04 : 0.11;
  for (let v = 0; v < 256; v++) {
    let norm = (v - blackPoint) / span;
    norm = Math.min(1, Math.max(0, norm));
    norm = Math.pow(norm, targetGamma);
    const sCurve = norm - (contrastStrength * Math.sin(2 * Math.PI * norm)) / (2 * Math.PI);
    toneLut[v] = Math.min(255, Math.max(0, sCurve * 255));
  }

  const edgeThresh = isAlreadyRetouched ? 14 : 30;
  const satBoost = isAlreadyRetouched ? 1.02 : 1.06;
  const stride = width * channels;

  for (let y = 0; y < height; y++) {
    const yOff = y * stride;
    const isBorderY = y === 0 || y === height - 1;

    for (let x = 0; x < width; x++) {
      const idx = yOff + x * channels;
      let r = data[idx];
      let g = data[idx + 1];
      let b = data[idx + 2];

      if (!isBorderY && x > 0 && x < width - 1) {
        let sumR = r * 4;
        let sumG = g * 4;
        let sumB = b * 4;
        let weight = 4;

        for (let dy = -1; dy <= 1; dy++) {
          const nRow = (y + dy) * stride;
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nIdx = nRow + (x + dx) * channels;
            const nr = data[nIdx];
            const ng = data[nIdx + 1];
            const nb = data[nIdx + 2];
            const diff = Math.abs(nr - r) + Math.abs(ng - g) + Math.abs(nb - b);
            if (diff < edgeThresh) {
              const w = diff < edgeThresh * 0.5 ? 2 : 1;
              sumR += nr * w;
              sumG += ng * w;
              sumB += nb * w;
              weight += w;
            }
          }
        }
        r = sumR / weight;
        g = sumG / weight;
        b = sumB / weight;
      }

      let tr = toneLut[Math.round(r)];
      let tg = toneLut[Math.round(g)];
      let tb = toneLut[Math.round(b)];

      const lum = 0.299 * tr + 0.587 * tg + 0.114 * tb;
      tr = lum + (tr - lum) * satBoost;
      tg = lum + (tg - lum) * satBoost;
      tb = lum + (tb - lum) * satBoost;

      out[idx] = Math.min(255, Math.max(0, Math.round(tr)));
      out[idx + 1] = Math.min(255, Math.max(0, Math.round(tg)));
      out[idx + 2] = Math.min(255, Math.max(0, Math.round(tb)));
      if (channels === 4) {
        out[idx + 3] = data[idx + 3];
      }
    }
  }

  return out;
}

// Map original archive filename -> studio-retouched master (clutter removed)
const RETOUCHED_BY_FILENAME = {
  'WhatsApp Image 2026-12-04 at 12.12.20 (1).jpeg': 'about-atrium-bar.jpg',
  'WhatsApp Image 2026-12-04 at 12.12.21.jpeg': 'service-residential-peninsula.jpg',
  'WhatsApp Image 2026-12-04 at 12.12.23 (1).jpeg': 'service-cabinetry-pantry.jpg',
  'WhatsApp Image 2026-12-04 at 12.12.35.jpeg': 'service-reception-backlit.jpg',
  'WhatsApp Image 2026-12-04 at 12.12.40 (2).jpeg': 'featured-boardroom-wall.jpg',
  'WhatsApp Image 2026-12-04 at 12.12.44 (1).jpeg': 'about-fluted-planter.jpg',
  'WhatsApp Image 2026-12-04 at 12.12.45.jpeg': 'hero-curved-reception.jpg',
  'WhatsApp Image 2026-12-04 at 12.12.50.jpeg': 'featured-hospitality-banquettes.jpg',
  'WhatsApp Image 2026-12-04 at 12.12.51.jpeg': 'hero-hospitality-dining.jpg',
  'WhatsApp Image 2026-12-04 at 12.12.52 (1).jpeg': 'service-commercial-shopfitting.jpg',
  'WhatsApp Image 2026-12-04 at 12.12.54 (2).jpeg': 'hero-illuminated-island.jpg',
};

// Tailored perimeter clutter-trimming crops by archive filename
const CROPS_BY_FILENAME = {
  'WhatsApp Image 2026-12-04 at 12.12.20.jpeg': { left: 0.02, top: 0.02, right: 0.08, bottom: 0.14 },
  'WhatsApp Image 2026-12-04 at 12.12.22 (1).jpeg': { left: 0.11, top: 0.01, right: 0.01, bottom: 0.04 },
  'WhatsApp Image 2026-12-04 at 12.12.22.jpeg': { left: 0.09, top: 0.01, right: 0.02, bottom: 0.02 },
  'WhatsApp Image 2026-12-04 at 12.12.23.jpeg': { left: 0.02, top: 0.03, right: 0.02, bottom: 0.02 },
  'WhatsApp Image 2026-12-04 at 12.12.24.jpeg': { left: 0.01, top: 0.02, right: 0.10, bottom: 0.02 },
  'WhatsApp Image 2026-12-04 at 12.12.25 (1).jpeg': { left: 0.12, top: 0.02, right: 0.02, bottom: 0.06 },
  'WhatsApp Image 2026-12-04 at 12.12.25.jpeg': { left: 0.045, top: 0.02, right: 0.01, bottom: 0.01 },
  'WhatsApp Image 2026-12-04 at 12.12.28.jpeg': { left: 0.01, top: 0.02, right: 0.06, bottom: 0.02 },
  'WhatsApp Image 2026-12-04 at 12.12.30.jpeg': { left: 0.02, top: 0.07, right: 0.09, bottom: 0.01 },
  'WhatsApp Image 2026-12-04 at 12.12.31.jpeg': { left: 0.02, top: 0.02, right: 0.04, bottom: 0.10 },
  'WhatsApp Image 2026-12-04 at 12.12.35 (1).jpeg': { left: 0.02, top: 0.06, right: 0.02, bottom: 0.02 },
  'WhatsApp Image 2026-12-04 at 12.12.40 (1).jpeg': { left: 0.01, top: 0.08, right: 0.01, bottom: 0.06 },
  'WhatsApp Image 2026-12-04 at 12.12.42 (1).jpeg': { left: 0.06, top: 0.02, right: 0.02, bottom: 0.06 },
  'WhatsApp Image 2026-12-04 at 12.12.43 (1).jpeg': { left: 0.02, top: 0.02, right: 0.12, bottom: 0.08 },
  'WhatsApp Image 2026-12-04 at 12.12.43.jpeg': { left: 0.02, top: 0.03, right: 0.12, bottom: 0.08 },
  'WhatsApp Image 2026-12-04 at 12.12.44.jpeg': { left: 0.06, top: 0.02, right: 0.02, bottom: 0.02 },
  'WhatsApp Image 2026-12-04 at 12.12.45 (1).jpeg': { left: 0.01, top: 0.02, right: 0.02, bottom: 0.02 },
  'WhatsApp Image 2026-12-04 at 12.12.47 (2).jpeg': { left: 0.02, top: 0.05, right: 0.02, bottom: 0.02 },
  'WhatsApp Image 2026-12-04 at 12.12.47.jpeg': { left: 0.10, top: 0.03, right: 0.02, bottom: 0.04 },
  'WhatsApp Image 2026-12-04 at 12.12.49.jpeg': { left: 0.02, top: 0.02, right: 0.02, bottom: 0.10 },
  'WhatsApp Image 2026-12-04 at 12.12.54 (1).jpeg': { left: 0.065, top: 0.0, right: 0.01, bottom: 0.02 },
  'WhatsApp Image 2026-12-04 at 12.12.54.jpeg': { left: 0.08, top: 0.04, right: 0.04, bottom: 0.08 },
  'WhatsApp Image 2026-12-04 at 12.12.58.jpeg': { left: 0.06, top: 0.03, right: 0.02, bottom: 0.16 },
  'WhatsApp Image 2026-12-04 at 12.13.03 (1).jpeg': { left: 0.02, top: 0.02, right: 0.14, bottom: 0.05 },
  'WhatsApp Image 2026-12-04 at 12.13.03.jpeg': { left: 0.05, top: 0.02, right: 0.02, bottom: 0.03 },
  'WhatsApp Image 2026-12-04 at 12.13.05.jpeg': { left: 0.01, top: 0.02, right: 0.10, bottom: 0.02 },
  'WhatsApp Image 2026-12-04 at 12.13.06.jpeg': { left: 0.02, top: 0.02, right: 0.02, bottom: 0.08 },
  'WhatsApp Image 2026-12-04 at 12.15.36.jpeg': { left: 0.05, top: 0.02, right: 0.02, bottom: 0.03 },
  'WhatsApp Image 2026-12-04 at 12.15.39 (1).jpeg': { left: 0.01, top: 0.04, right: 0.01, bottom: 0.04 },
  'WhatsApp Image 2026-12-04 at 12.15.39.jpeg': { left: 0.01, top: 0.02, right: 0.08, bottom: 0.02 },
};

// Dedicated Homepage & Section Assets (each uses a unique archive photo!)
const CURATED_ASSETS = [
  // === 10 HERO GSAP SLIDES (Expanded from 4 -> 10!) ===
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.45.jpeg', dest: 'hero/hero-curved-reception.webp', targetWidth: 1920, quality: 93 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.54 (2).jpeg', dest: 'hero/hero-illuminated-island.webp', targetWidth: 1920, quality: 93 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.51.jpeg', dest: 'hero/hero-hospitality-dining.webp', targetWidth: 1920, quality: 93 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.25.jpeg', dest: 'hero/hero-luxury-kitchen.webp', targetWidth: 1850, quality: 93 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.08.jpeg', dest: 'hero/hero-charcoal-timber-lobby.webp', targetWidth: 1850, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.04.jpeg', dest: 'hero/hero-coffered-restaurant-pos.webp', targetWidth: 1850, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.09 (1).jpeg', dest: 'hero/hero-cinema-pastry-bar.webp', targetWidth: 1850, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.01.jpeg', dest: 'hero/hero-corporate-teal-credenza.webp', targetWidth: 1850, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.32.jpeg', dest: 'hero/hero-checkerboard-lockers.webp', targetWidth: 1850, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.09 (2).jpeg', dest: 'hero/hero-bolstered-teal-desk.webp', targetWidth: 1850, quality: 92 },

  // === 3 FEATURED HOMEPAGE HIGHLIGHTS ===
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.45 (1).jpeg', dest: 'featured/featured-curved-fluted-desk.webp', targetWidth: 1600, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.50.jpeg', dest: 'featured/featured-hospitality-banquettes.webp', targetWidth: 1700, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.40 (2).jpeg', dest: 'featured/featured-boardroom-wall.webp', targetWidth: 1700, quality: 92 },

  // === 2 ABOUT US CRAFTSMANSHIP PHOTOS ===
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.20 (1).jpeg', dest: 'about/about-atrium-bar.webp', targetWidth: 1400, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.44 (1).jpeg', dest: 'about/about-fluted-planter.webp', targetWidth: 1400, quality: 92 },

  // === 6 SERVICES CARDS ===
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.15.38.jpeg', dest: 'services/service-hospitality-bar.webp', targetWidth: 1600, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.21.jpeg', dest: 'services/service-residential-peninsula.webp', targetWidth: 1600, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.52 (1).jpeg', dest: 'services/service-commercial-shopfitting.webp', targetWidth: 1600, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.35.jpeg', dest: 'services/service-reception-backlit.webp', targetWidth: 1600, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.23 (1).jpeg', dest: 'services/service-cabinetry-pantry.webp', targetWidth: 1400, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.43.jpeg', dest: 'services/service-specialised-fluted.webp', targetWidth: 1400, quality: 92 },

  // === 24 PORTFOLIO GALLERY ITEMS ===
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.22 (1).jpeg', dest: 'portfolio/hosp-bulkhead-banquette.webp', targetWidth: 1700, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.43 (1).jpeg', dest: 'portfolio/hosp-fluted-lounge.webp', targetWidth: 1500, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.03 (1).jpeg', dest: 'portfolio/hosp-striped-pos-counter.webp', targetWidth: 1700, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.57 (3).jpeg', dest: 'portfolio/hosp-walnut-canteen-bar.webp', targetWidth: 1600, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.58.jpeg', dest: 'portfolio/res-wardrobe-cupboards.webp', targetWidth: 1500, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.25 (1).jpeg', dest: 'portfolio/res-floating-workstation.webp', targetWidth: 1300, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.54.jpeg', dest: 'portfolio/res-oak-breakfast-kitchen.webp', targetWidth: 1600, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.47.jpeg', dest: 'portfolio/res-scullery-cabinetry.webp', targetWidth: 1500, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.15.36 (1).jpeg', dest: 'portfolio/mall-cinema-tickets.webp', targetWidth: 1600, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.15.36.jpeg', dest: 'portfolio/mall-concourse-kiosks.webp', targetWidth: 1600, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.15.39 (1).jpeg', dest: 'portfolio/mall-cinema-snacks.webp', targetWidth: 1600, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.54 (1).jpeg', dest: 'portfolio/mall-qsr-service-counter.webp', targetWidth: 1750, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.52.jpeg', dest: 'portfolio/retail-curved-counter.webp', targetWidth: 1700, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.15.37 (1).jpeg', dest: 'portfolio/retail-lodge-boutique.webp', targetWidth: 1600, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.00.jpeg', dest: 'portfolio/retail-gelato-vitrine.webp', targetWidth: 1700, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.20.jpeg', dest: 'portfolio/retail-cafe-banquette.webp', targetWidth: 1700, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.09.jpeg', dest: 'portfolio/rec-glass-display-lobby.webp', targetWidth: 1750, quality: 92 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.05.jpeg', dest: 'portfolio/rec-illuminated-club-desk.webp', targetWidth: 1700, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.22.jpeg', dest: 'portfolio/rec-executive-long-desk.webp', targetWidth: 1700, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.06.jpeg', dest: 'portfolio/rec-bolstered-curve-desk.webp', targetWidth: 1500, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.30.jpeg', dest: 'portfolio/cab-office-coffee-station.webp', targetWidth: 1700, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.40 (1).jpeg', dest: 'portfolio/cab-slatted-booth-pods.webp', targetWidth: 1400, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.13.06 (1).jpeg', dest: 'portfolio/cab-commercial-lockers.webp', targetWidth: 1500, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.23.jpeg', dest: 'portfolio/cab-diagonal-slat-screen.webp', targetWidth: 1400, quality: 91 },

  // === 6 INDUSTRIES WE SERVE ===
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.47 (1).jpeg', dest: 'industries/ind-hospitality.webp', targetWidth: 1500, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.15.39 (2).jpeg', dest: 'industries/ind-shopping-malls.webp', targetWidth: 1500, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.49.jpeg', dest: 'industries/ind-corporate-offices.webp', targetWidth: 1500, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.15.38 (3).jpeg', dest: 'industries/ind-retail-stores.webp', targetWidth: 1500, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.15.37.jpeg', dest: 'industries/ind-health-clubs.webp', targetWidth: 1500, quality: 91 },
  { archiveFile: 'WhatsApp Image 2026-12-04 at 12.12.24.jpeg', dest: 'industries/ind-residential-homes.webp', targetWidth: 1500, quality: 91 },
];

async function masterToWebp({ archiveFile, dest, targetWidth, quality }) {
  const retouchedFile = RETOUCHED_BY_FILENAME[archiveFile];
  const isRetouched = Boolean(retouchedFile);
  const srcPath = isRetouched
    ? path.join(SRC_RETOUCHED, retouchedFile)
    : path.join(SRC_ARCHIVE, archiveFile);
  const crop = isRetouched ? null : CROPS_BY_FILENAME[archiveFile] || null;

  const outPath = path.join(OUT_ROOT, dest);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  let base = sharp(srcPath).rotate();
  const meta = await base.metadata();

  if (crop && meta.width && meta.height) {
    const left = Math.round(meta.width * (crop.left || 0));
    const top = Math.round(meta.height * (crop.top || 0));
    const right = Math.round(meta.width * (crop.right || 0));
    const bottom = Math.round(meta.height * (crop.bottom || 0));
    const width = Math.max(100, meta.width - left - right);
    const height = Math.max(100, meta.height - top - bottom);
    base = base.extract({ left, top, width, height });
  }

  const { data: rawData, info: rawInfo } = await base
    .raw()
    .toBuffer({ resolveWithObject: true });

  const masteredBuffer = enhanceRawRgbBuffer(
    rawData,
    rawInfo.width,
    rawInfo.height,
    rawInfo.channels,
    isRetouched
  );

  const maxAllowedWidth = Math.min(targetWidth, Math.round(rawInfo.width * 1.45));

  const finalInfo = await sharp(masteredBuffer, {
    raw: {
      width: rawInfo.width,
      height: rawInfo.height,
      channels: rawInfo.channels,
    },
  })
    .resize({
      width: maxAllowedWidth,
      kernel: sharp.kernel.lanczos3,
    })
    .sharpen({
      sigma: isRetouched ? 0.75 : 0.95,
      m1: isRetouched ? 0.85 : 1.2,
      m2: 0.35,
      x1: 2,
      y2: 10,
      y3: 16,
    })
    .webp({
      quality,
      smartSubsample: true,
      effort: 5,
    })
    .toFile(outPath);

  return { size: finalInfo.size, width: finalInfo.width, height: finalInfo.height, isRetouched };
}

async function run() {
  if (fs.existsSync(OUT_ROOT)) {
    fs.rmSync(OUT_ROOT, { recursive: true, force: true });
  }
  fs.mkdirSync(OUT_ROOT, { recursive: true });

  // Verify zero duplicates among curated homepage assets
  const seenHomepageFiles = new Set();
  for (const item of CURATED_ASSETS) {
    if (seenHomepageFiles.has(item.archiveFile)) {
      throw new Error(`Duplicate homepage source image detected: ${item.archiveFile}`);
    }
    seenHomepageFiles.add(item.archiveFile);
  }

  let totalBytes = 0;

  console.log(`=== Mastering ${CURATED_ASSETS.length} Curated Homepage & Section WebP Assets ===`);
  for (const item of CURATED_ASSETS) {
    const info = await masterToWebp(item);
    totalBytes += info.size;
    console.log(
      `✓ ${item.dest} (${info.width}x${info.height}, ${(info.size / 1024).toFixed(1)} KB)`
    );
  }

  // Master ALL 93 Archive Photos for the Complete Master Catalogue (cat-001.webp .. cat-093.webp)
  const allArchiveFiles = fs
    .readdirSync(SRC_ARCHIVE)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort();

  console.log(`\n=== Mastering ALL ${allArchiveFiles.length} Folder Photographs for Full Master Catalogue ===`);
  for (let i = 0; i < allArchiveFiles.length; i++) {
    const archiveFile = allArchiveFiles[i];
    const num = String(i + 1).padStart(3, '0');
    const dest = `catalogue/cat-${num}.webp`;
    const info = await masterToWebp({
      archiveFile,
      dest,
      targetWidth: 1550,
      quality: 90,
    });
    totalBytes += info.size;
    if ((i + 1) % 15 === 0 || i === allArchiveFiles.length - 1) {
      console.log(`  Processed ${i + 1}/${allArchiveFiles.length} catalogue images (latest: ${dest}, ${info.width}x${info.height})`);
    }
  }

  console.log(
    `\nSuccessfully mastered ${CURATED_ASSETS.length} curated homepage images + ${allArchiveFiles.length} complete catalogue images (${(totalBytes / 1024 / 1024).toFixed(2)} MB total).`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
