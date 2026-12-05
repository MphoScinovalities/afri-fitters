import {
  FeaturedHighlight,
  HeroSlide,
  PortfolioCategory,
  PortfolioItem,
  ServiceItem,
} from '../types';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'curved-reception-joinery',
    eyebrow: 'Reception & Commercial Interiors',
    contextTitle: 'Sculpted Veined Stone & Fluted Oak Reception Counter',
    sector: 'Corporate Lobbies • Hospitality • Commercial Suites',
    image: '/images/hero/hero-curved-reception.webp',
    materialSpec: 'Curved Veined Quartz • Vertical Fluted Oak Slats • Acoustic Wall Battens',
    attribution: 'Custom Reception Joinery',
  },
  {
    id: 'illuminated-island-counter',
    eyebrow: 'Specialised Illuminated Fittings',
    contextTitle: 'Under-Lit Geometric Bar Counter & Perforated Feature Screen',
    sector: 'Commercial Lounges • Hospitality • Corporate Hubs',
    image: '/images/hero/hero-illuminated-island.webp',
    materialSpec: 'CNC Geometric Fascia • Concealed Linear LED • Solid Surface Top',
    attribution: 'Specialised Interior Fitting',
  },
  {
    id: 'hospitality-dining-fitout',
    eyebrow: 'Hospitality Environments',
    contextTitle: 'Curved Leather Banquettes, Ceiling Lattice & Timber Wall Panelling',
    sector: 'Restaurants • Hotel Dining • Lounges',
    image: '/images/hero/hero-hospitality-dining.webp',
    materialSpec: 'Hardwood Wall Battens • Overhead Timber Grid • Custom Booth Seating',
    attribution: 'Hospitality Interior Fit-Out',
  },
  {
    id: 'contemporary-kitchen-joinery',
    eyebrow: 'Residential Custom Cabinetry',
    contextTitle: 'Walnut, Frosted Glass & Waterfall Quartz Kitchen Installation',
    sector: 'Luxury Homes • Residential Developments',
    image: '/images/hero/hero-luxury-kitchen.webp',
    materialSpec: 'Warm Walnut Framing • Waterfall White Quartz • Floating Hardwood Shelves',
    attribution: 'Residential Carpentry',
  },
];

export const FEATURED_HIGHLIGHTS: FeaturedHighlight[] = [
  {
    id: 'feat-curved-reception',
    eyebrow: '01 / Front-of-House Precision',
    title: 'Split-Level Curved Fluted Oak & Stone Reception Workstation',
    category: 'Reception Areas',
    image: '/images/featured/featured-curved-fluted-desk.webp',
    description:
      'Sweeping ergonomic reception station combining vertical solid-oak battens with a mitered stone transaction riser, integrated pigeonhole storage, and concealed cable routing.',
    materials: 'Solid Oak Slats • Veined Quartz • Matte White Worktop',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'feat-hospitality-banquettes',
    eyebrow: '02 / Hospitality Environments',
    title: 'Curved Restaurant Banquettes & Diagonal Timber Feature Walls',
    category: 'Hospitality Projects',
    image: '/images/featured/featured-hospitality-banquettes.webp',
    description:
      'High-capacity dining room installation integrating tailored curved booth seating, ceiling timber latticework, and acoustic diagonal wall battens.',
    materials: 'Hardwood Framing • Contract Upholstery • Acoustic Wall Timber',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'feat-boardroom-media-wall',
    eyebrow: '03 / Commercial Interiors',
    title: 'Faceted Charcoal Acoustic Media Wall & Custom Credenza',
    category: 'Custom Cabinetry',
    image: '/images/featured/featured-boardroom-wall.webp',
    description:
      'Architectural geometric bevelled media feature wall with flush screen recess, paired with a custom beverage credenza and power-integrated boardroom table.',
    materials: 'Faceted Acoustic Panelling • Matte White Credenza • Flush Media Housing',
    attribution: 'Joinery & Fit-Out Showcase',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'hospitality-fitting',
    number: '01',
    title: 'Hospitality Fitting',
    tagline: 'Atmospheric, durable timber and stone installations built for guest impact and continuous service.',
    image: '/images/services/service-hospitality-bar.webp',
    deliverables: [
      'Hotel reception counters',
      'Restaurant counters',
      'Bar counters',
      'Hotel cabinetry',
      'Reception furniture',
      'Guest-area installations',
    ],
    portfolioCategory: 'Hospitality Projects',
  },
  {
    id: 'residential-carpentry',
    number: '02',
    title: 'Residential Carpentry',
    tagline: 'Tailored kitchens, bedroom wardrobes, and architectural storage crafted around modern home living.',
    image: '/images/services/service-residential-peninsula.webp',
    deliverables: [
      'Kitchen cabinetry',
      'Bedroom wardrobes',
      'Built-in cupboards',
      'TV units',
      'Custom shelving',
      'Home office furniture',
    ],
    portfolioCategory: 'Residential Projects',
  },
  {
    id: 'commercial-shopfitting',
    number: '03',
    title: 'Commercial Shopfitting',
    tagline: 'Turnkey shopping centre installations, retail counters, and high-traffic commercial joinery.',
    image: '/images/services/service-commercial-shopfitting.webp',
    deliverables: [
      'Shopping centre installations',
      'Retail counters',
      'Shop displays',
      'Service counters',
      'Customer reception desks',
      'Commercial cabinetry',
    ],
    portfolioCategory: 'Shopping Centre Projects',
  },
  {
    id: 'reception-installations',
    number: '04',
    title: 'Reception & Front Desk Installations',
    tagline: 'Commanding first-impression counters designed for workflow ergonomics, POS integration, and brand presence.',
    image: '/images/services/service-reception-backlit.webp',
    deliverables: [
      'Office reception counters',
      'Hotel reception desks',
      'Cinema ticket counters',
      'Customer service stations',
      'Custom-designed reception furniture',
    ],
    portfolioCategory: 'Reception Areas',
  },
  {
    id: 'custom-cabinetry-joinery',
    number: '05',
    title: 'Custom Cabinetry & Joinery',
    tagline: 'Precision-milled storage walls, framed glass vitrines, and bespoke architectural woodwork.',
    image: '/images/services/service-cabinetry-pantry.webp',
    deliverables: [
      'Wall-mounted cabinets',
      'Glass display cabinets',
      'Storage solutions',
      'Bespoke furniture',
      'Decorative woodwork',
    ],
    portfolioCategory: 'Custom Cabinetry',
  },
  {
    id: 'specialised-interior-fittings',
    number: '06',
    title: 'Specialised Interior Fittings',
    tagline: 'LED-integrated joinery, fluted acoustic timber screens, ceiling bulkheads, and custom spatial detailing.',
    image: '/images/services/service-specialised-fluted.webp',
    deliverables: [
      'Illuminated counters',
      'Integrated shelving',
      'Display installations',
      'Custom interior finishing',
    ],
    portfolioCategory: 'Retail Installations',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Hospitality Projects',
  'Residential Projects',
  'Shopping Centre Projects',
  'Retail Installations',
  'Reception Areas',
  'Custom Cabinetry',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // === SHOPPING CENTRE PROJECTS (4) ===
  {
    id: 'mall-cinema-ticketing',
    title: 'Illuminated Cinema Ticketing & Self-Service Counter',
    category: 'Shopping Centre Projects',
    image: '/images/portfolio/mall-cinema-tickets.webp',
    aspectRatio: 'square',
    summary:
      'High-traffic commercial ticketing and self-service terminal counter featuring seamless curved solid-surface joinery and recessed horizontal LED illumination strips.',
    materials: ['Thermoformed Solid Surface', 'Recessed Linear LED Channels', 'Flush Kiosk Cutouts'],
    scopeHighlights: [
      'Multi-terminal self-service kiosk housing',
      'Recessed front-fascia accent lighting',
      'Heavy-duty commercial concourse durability',
    ],
    environment: 'Cinema & Entertainment Concourse',
    attribution: 'Design Direction Reference',
    attributionNote:
      'Showcasing illuminated cinema ticketing, self-service terminal integration, and commercial concourse joinery capabilities.',
  },
  {
    id: 'mall-recessed-kiosk-pods',
    title: 'Slatted Timber Self-Service Kiosk Alcoves',
    category: 'Shopping Centre Projects',
    image: '/images/portfolio/mall-concourse-kiosks.webp',
    aspectRatio: 'square',
    summary:
      'Architectural vertical timber-fin bulkhead and sculpted curved surrounds framing recessed self-service dispensing stations.',
    materials: ['CNC-Profiled Surrounds', 'Vertical Ash-Tone Timber Fins', 'Integrated Cup Dispensers'],
    scopeHighlights: [
      'Precision curved aperture surrounds',
      'Overhead architectural slatted timber baffle',
      'Service-accessible rear maintenance panelling',
    ],
    environment: 'Shopping Centre Food & Beverage Node',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'mall-illuminated-concession',
    title: 'Illuminated Concourse Concession & Glass Display Counter',
    category: 'Shopping Centre Projects',
    image: '/images/portfolio/mall-cinema-snacks.webp',
    aspectRatio: 'square',
    summary:
      'Modular commercial concession counter uniting curved glass display vitrines with horizontal LED-lit solid-surface counter modules.',
    materials: ['Moulded Solid Surface', 'Curved Glass Display Vitrines', 'Integrated Linear LED Strips'],
    scopeHighlights: [
      'Seamless integration of curved glass showcases',
      'Illuminated horizontal fascia routing',
      'High-volume queue-line durability',
    ],
    environment: 'Shopping Mall Cinema Concourse',
    attribution: 'Design Direction Reference',
  },
  {
    id: 'mall-qsr-front-counter',
    title: 'Full-Span Commercial Restaurant & Takeaway Counter',
    category: 'Shopping Centre Projects',
    image: '/images/portfolio/mall-qsr-service-counter.webp',
    aspectRatio: 'wide',
    summary:
      'Long-span commercial food-court service counter featuring horizontal timber slat cladding, durable dark stone countertop, and integrated overhead lightbox framing.',
    materials: ['Horizontal Timber Battens', 'Polished Dark Stone Top', 'Commercial POS Cutouts'],
    scopeHighlights: [
      'Full-width high-traffic front service counter',
      'Perforated ventilation fascia panels',
      'Coordinated banquette seating return',
    ],
    environment: 'Shopping Centre Food Court',
    attribution: 'Joinery & Fit-Out Showcase',
  },

  // === RECEPTION AREAS (4) ===
  {
    id: 'rec-glass-display-suite',
    title: 'Custom Timber Reception Desk & Wall-Mounted Glass Cabinets',
    category: 'Reception Areas',
    image: '/images/portfolio/rec-glass-display-lobby.webp',
    aspectRatio: 'wide',
    summary:
      'Refined corporate and hospitality reception suite pairing a full-width dark walnut front desk and stone transaction top with six-door framed glass wall cabinetry.',
    materials: ['Dark Walnut Veneer', 'Honed Stone Countertop', 'Clear Tempered Glass & Framing'],
    scopeHighlights: [
      'Six-bay wall-mounted glass display cabinet',
      'Full-height concealed storage column',
      'Clean-lined front desk with rear credenza',
    ],
    environment: 'Corporate & Hospitality Reception',
    attribution: 'Design Direction Reference',
    attributionNote:
      'Showcasing custom reception desks, wall-mounted glass display cabinets, and tailored commercial lobby interiors.',
  },
  {
    id: 'rec-illuminated-club-desk',
    title: 'Illuminated Commercial Health Club Reception Counter',
    category: 'Reception Areas',
    image: '/images/portfolio/rec-illuminated-club-desk.webp',
    aspectRatio: 'wide',
    summary:
      'Monolithic crisp-white multi-terminal commercial reception desk engineered with a recessed under-lip LED light trough and turnstile access integration.',
    materials: ['High-Durability White Solid Surface', 'Concealed Warm LED Trough', 'Recessed Kick Plinth'],
    scopeHighlights: [
      'Three-station member check-in counter',
      'Continuous shadow-gap LED wash lighting',
      'Seamless mitered waterfall end returns',
    ],
    environment: 'Commercial Fitness & Wellness Lobby',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'rec-executive-twin-desk',
    title: 'Executive Twin-Station Charcoal & Walnut Counter',
    category: 'Reception Areas',
    image: '/images/portfolio/rec-executive-long-desk.webp',
    aspectRatio: 'wide',
    summary:
      'Long-span commercial customer service and reception desk engineered in matte anthracite and warm walnut end-panels with lockable three-drawer pedestals.',
    materials: ['Matte Anthracite Melamine', 'Warm Walnut Architectural Ends', 'Heavy-Duty Drawer Runners'],
    scopeHighlights: [
      'Multi-operator ergonomic desk span',
      'Privacy upstand riser for screen concealment',
      'Integrated dual three-drawer storage units',
    ],
    environment: 'Commercial Office & Service Lobby',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'rec-bolstered-corner-desk',
    title: 'Sculpted Triple-Bolster Curved Reception Station',
    category: 'Reception Areas',
    image: '/images/portfolio/rec-bolstered-curve-desk.webp',
    aspectRatio: 'portrait',
    summary:
      'Bespoke curved corner reception counter combining upholstered charcoal horizontal bolsters with a crisp white wrap-around transaction surface.',
    materials: ['Curved Timber Subframe', 'Charcoal Upholstered Bolsters', 'Matte White Solid Worktop'],
    scopeHighlights: [
      'Tight-radius curved corner fabrication',
      'Tactile upholstered front fascia',
      'Split-level reception & admin counter',
    ],
    environment: 'Commercial Reception Lobby',
    attribution: 'Joinery & Fit-Out Showcase',
  },

  // === HOSPITALITY PROJECTS (4) ===
  {
    id: 'hosp-faceted-bulkhead-booth',
    title: 'Geometric Timber Ceiling Bulkhead & Upholstered Banquette',
    category: 'Hospitality Projects',
    image: '/images/portfolio/hosp-bulkhead-banquette.webp',
    aspectRatio: 'wide',
    summary:
      'Architectural suspended timber bulkhead featuring triangular coffered geometry and warm pendant drops above a full-length custom dining banquette.',
    materials: ['Architectural Birch/Oak Ply', 'Upholstered Seat & Backrest Cushions', 'Flush Skirt Power'],
    scopeHighlights: [
      '3D geometric coffered ceiling bulkhead',
      'Angled timber backrest supports',
      'Integrated guest charging outlets in plinth',
    ],
    environment: 'Boutique Restaurant & Lounge',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'hosp-fluted-planter-booth',
    title: 'Vertical Fluted Wall Panelling & Planter Banquette',
    category: 'Hospitality Projects',
    image: '/images/portfolio/hosp-fluted-lounge.webp',
    aspectRatio: 'square',
    summary:
      'Contemporary dining lounge combining full-height acoustic timber battens, brass wall sconces, an integrated greenery trough, and vertical channel-tufted seating.',
    materials: ['Acoustic Timber Slats', 'Channel-Tufted Upholstery', 'Solid Hardwood Tabletop'],
    scopeHighlights: [
      'Seamless slatted feature wall installation',
      'Concealed planter joinery behind seating',
      'Custom solid-ash hospitality dining table',
    ],
    environment: 'Hospitality Dining & Hotel Lounge',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'hosp-laminated-pos-counter',
    title: 'Multi-Tone Hardwood Slat Restaurant Service Counter',
    category: 'Hospitality Projects',
    image: '/images/portfolio/hosp-striped-pos-counter.webp',
    aspectRatio: 'wide',
    summary:
      'Hospitality order counter and matching overhead fascia crafted from horizontal multi-tone timber slats with warm under-counter LED wash.',
    materials: ['Multi-Tone Stained Hardwood Strips', 'Dark Quartz Countertop', 'Under-Lip Warm LED Strip'],
    scopeHighlights: [
      'Three-station POS terminal integration',
      'Coordinated overhead bulkhead joinery',
      'Mitered corner slat alignment',
    ],
    environment: 'Commercial Restaurant & Bar',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'hosp-walnut-canteen-bar',
    title: 'Solid Walnut Waterfall Bar Counter & Open Display Shelving',
    category: 'Hospitality Projects',
    image: '/images/portfolio/hosp-walnut-canteen-bar.webp',
    aspectRatio: 'square',
    summary:
      'Warm solid-hardwood waterfall breakfast and hospitality bar counter paired with slatted ceiling timber and full-wall open crockery shelving.',
    materials: ['Mitered Solid Walnut Top', 'Slatted Timber Ceiling', 'Custom Open Wall Shelving'],
    scopeHighlights: [
      'Thick mitered waterfall timber counter',
      'Rear beverage & espresso counter cabinetry',
      'Coordinated slatted ceiling lighting rails',
    ],
    environment: 'Hospitality & Staff Dining Lounge',
    attribution: 'Joinery & Fit-Out Showcase',
  },

  // === RESIDENTIAL PROJECTS (4) ===
  {
    id: 'res-bedroom-wardrobe-wall',
    title: 'Full-Height Bedroom Wardrobe & Organiser System',
    category: 'Residential Projects',
    image: '/images/portfolio/res-wardrobe-cupboards.webp',
    aspectRatio: 'portrait',
    summary:
      'Floor-to-ceiling custom bedroom storage wall combining tall hanging cupboards, exposed woodgrain six-drawer banks, and central open shelving bays.',
    materials: ['Textured Walnut Woodgrain', 'Matte White Doors', 'Brushed Stainless Bar Handles'],
    scopeHighlights: [
      'Full ceiling-scribed cornice surround',
      'Dual bank of six smooth-glide drawers',
      'Modular central display & organiser alcove',
    ],
    environment: 'Residential Bedroom & Dressing Area',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'res-floating-study-station',
    title: 'Floating Solid-Oak Home Office Desk & Acoustic Feature',
    category: 'Residential Projects',
    image: '/images/portfolio/res-floating-workstation.webp',
    aspectRatio: 'portrait',
    summary:
      'Minimalist wall-mounted oak workstation with flush desktop power grommet set beneath illuminated geometric bevelled acoustic wall panels.',
    materials: ['Solid Edge-Banded Oak', 'Flush Desktop Power Dock', 'Bevelled Acoustic Felt Panels'],
    scopeHighlights: [
      'Cantilevered heavy-duty bracket support',
      'Integrated cable & power management',
      'Architectural wall sconce & acoustic backing',
    ],
    environment: 'Home Office & Study Nook',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'res-oak-breakfast-kitchen',
    title: 'Light Oak Overhead Cupboards & Breakfast Peninsula',
    category: 'Residential Projects',
    image: '/images/portfolio/res-oak-breakfast-kitchen.webp',
    aspectRatio: 'wide',
    summary:
      'Clean modern apartment and studio kitchen pairing handleless light-oak wall cabinetry with matte charcoal base units and an extended four-seater breakfast counter.',
    materials: ['Light Natural Oak Melamine', 'Matte Charcoal Base Units', 'Crisp White Peninsula Top'],
    scopeHighlights: [
      'Handleless continuous grain wall cupboards',
      'Integrated sink, appliance bay & bar seating',
      'Compact high-efficiency spatial layout',
    ],
    environment: 'Residential Apartment & Studio Kitchen',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'res-scullery-cabinetry',
    title: 'Custom Scullery & Kitchenette Joinery with Open Timber Shelf',
    category: 'Residential Projects',
    image: '/images/portfolio/res-scullery-cabinetry.webp',
    aspectRatio: 'wide',
    summary:
      'Functional scullery and utility kitchen installation featuring soft-close corner cabinetry, walnut-framed open appliance shelving, and a reflective glass splashback.',
    materials: ['Matte Ivory Doors', 'Warm Walnut Carcass Trim', 'Back-Painted Glass Splashback'],
    scopeHighlights: [
      'Angled corner sink & dishwasher integration',
      'Custom open walnut microwave & storage shelf',
      'Durable quartz worktop with rear upstand',
    ],
    environment: 'Residential Scullery & Utility Kitchen',
    attribution: 'Joinery & Fit-Out Showcase',
  },

  // === RETAIL INSTALLATIONS (4) ===
  {
    id: 'retail-curved-beverage-counter',
    title: 'Curved Retail Food & Beverage Serving Counter',
    category: 'Retail Installations',
    image: '/images/portfolio/retail-curved-counter.webp',
    aspectRatio: 'wide',
    summary:
      'High-hygiene curved retail counter engineered with flush stainless-steel topping wells, angled woodgrain feature panelling, and solid-surface worktops.',
    materials: ['Curved Gloss & Woodgrain Panelling', 'Solid Surface Worktop', 'Stainless Gastronorm Cutouts'],
    scopeHighlights: [
      'Seamless radiused corner joinery',
      '12-bay recessed stainless serving wells',
      'Heavy-duty recessed aluminium kickplate',
    ],
    environment: 'Retail Food & Beverage Store',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'retail-boutique-merchandise-wall',
    title: 'Boutique Retail Display Wall with Rolling Ladder Rail',
    category: 'Retail Installations',
    image: '/images/portfolio/retail-lodge-boutique.webp',
    aspectRatio: 'square',
    summary:
      'Custom lodge and lifestyle boutique retail shelving combining adjustable garment hanging bays, concealed shelf lighting, rolling library rail, and lockable top cupboards.',
    materials: ['Bleached Oak Cabinetry', 'Blackened Steel Ladder Rail', 'Concealed Warm Shelf LEDs'],
    scopeHighlights: [
      'Lockable overhead stock storage cupboards',
      'Adjustable slotted retail merchandising bays',
      'Integrated warm display lighting per bay',
    ],
    environment: 'Hospitality Curio & Boutique Retail',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'retail-gelato-vitrine',
    title: 'Refrigerated Glass Vitrine & Woodgrain Retail Counter',
    category: 'Retail Installations',
    image: '/images/portfolio/retail-gelato-vitrine.webp',
    aspectRatio: 'wide',
    summary:
      'Custom shopfitting surround uniting a curved refrigerated gelato showcase with diagonal bleached-timber front panelling and rear preparation cabinetry.',
    materials: ['Bleached Oak Feature Cladding', 'Matte White Panelling', 'Refrigerated Display Housing'],
    scopeHighlights: [
      'Flush housing for commercial display freezer',
      'Diagonal timber & white geometric fascia',
      'Coordinated rear espresso & prep cabinetry',
    ],
    environment: 'Specialty Retail Storefront',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'retail-cafe-banquette',
    title: 'Commercial Café Timber Banquette & Pedestal Seating',
    category: 'Retail Installations',
    image: '/images/portfolio/retail-cafe-banquette.webp',
    aspectRatio: 'wide',
    summary:
      'Continuous built-in oak café seating bench with angled upholstered lumbar backrests, integrated plug points, and crisp square café tables.',
    materials: ['Natural Oak Bench Carcass', 'Two-Tone Contract Upholstery', 'Flush Plinth Power Sockets'],
    scopeHighlights: [
      'Ergonomic angled timber & cushion backrests',
      'Built-in customer charging sockets along base',
      'Durable high-traffic café shopfitting',
    ],
    environment: 'Retail Café & Quick-Service Dining',
    attribution: 'Joinery & Fit-Out Showcase',
  },

  // === CUSTOM CABINETRY (4) ===
  {
    id: 'cab-corporate-coffee-station',
    title: 'Corporate Pause-Area Coffee & Appliance Cabinetry',
    category: 'Custom Cabinetry',
    image: '/images/portfolio/cab-office-coffee-station.webp',
    aspectRatio: 'wide',
    summary:
      'Purpose-built office refreshment joinery housing dual microwave bays, full-height refrigerator enclosure, under-cabinet LED task lighting, and soft-close storage.',
    materials: ['Warm Oak Structural Carcass', 'Matte Ivory Doors & Drawers', 'Glass Splashback & LED Strip'],
    scopeHighlights: [
      'Ventilated dual appliance tower & fridge housing',
      'Concealed under-pelmet LED counter lighting',
      'Four-drawer cutlery & consumables bank',
    ],
    environment: 'Corporate Office Pause Area',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'cab-slatted-booth-seating',
    title: 'Solid Oak Slatted Architectural Booth & Divider Pods',
    category: 'Custom Cabinetry',
    image: '/images/portfolio/cab-slatted-booth-pods.webp',
    aspectRatio: 'portrait',
    summary:
      'Double-sided open-plan collaborative booth crafted in natural solid oak with continuous horizontal slat screens and tailored deep-burgundy upholstery.',
    materials: ['Solid Natural Ash/Oak', 'Shadow-Gap Black Backing', 'Commercial Vinyl Upholstery'],
    scopeHighlights: [
      'Acoustic semi-private slatted spine',
      'Mitered chunky timber armrest framing',
      'Modular back-to-back commercial seating',
    ],
    environment: 'Corporate Collaborative Workspace',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'cab-commercial-locker-room',
    title: 'Numbered Timber Club Lockers & Hardwood Slatted Bench',
    category: 'Custom Cabinetry',
    image: '/images/portfolio/cab-commercial-lockers.webp',
    aspectRatio: 'portrait',
    summary:
      'Full-room bespoke locker installation featuring precision-aligned numbered timber doors, laser-cut black steel number plates, and cantilevered dark hardwood benching.',
    materials: ['Engineered Structural Strand Timber', 'Powder-Coated Number Plates', 'Stained Hardwood Bench Slats'],
    scopeHighlights: [
      'Multi-tier numbered locker bank alignment',
      'Integrated L-shaped slatted changing bench',
      'Moisture-resistant commercial hardware',
    ],
    environment: 'Health Club & End-of-Trip Facility',
    attribution: 'Joinery & Fit-Out Showcase',
  },
  {
    id: 'cab-diagonal-slat-screen',
    title: 'Diagonal Slatted Timber Architectural Screen & Signage Backing',
    category: 'Custom Cabinetry',
    image: '/images/portfolio/cab-diagonal-slat-screen.webp',
    aspectRatio: 'portrait',
    summary:
      'Floor-to-ceiling diagonal solid-timber lattice partition with a floating solid wood signage backboard and warm suspended filament lighting.',
    materials: ['Diagonal Solid Oak Battens', 'Bookmatched Timber Backing Board', 'Warm Pendant Integration'],
    scopeHighlights: [
      'Precision 45-degree slatted screen joinery',
      'Floating solid-timber brand mount panel',
      'Semi-transparent spatial zoning divider',
    ],
    environment: 'Corporate Reception & Waiting Lounge',
    attribution: 'Joinery & Fit-Out Showcase',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Customised Solutions',
    description:
      'Every counter, wardrobe, and commercial fit-out is measured and engineered around your exact floorplan, workflow, and architectural brief.',
  },
  {
    number: '02',
    title: 'Quality Craftsmanship',
    description:
      'Precision CNC and workshop joinery, tight mitered edges, durable commercial-grade boards, solid hardwoods, and premium hardware.',
  },
  {
    number: '03',
    title: 'Professional Installations',
    description:
      'Disciplined on-site fitting teams coordinating cleanly with architects, main contractors, electrical services, and venue schedules.',
  },
  {
    number: '04',
    title: 'Functional Designs',
    description:
      'Ergonomic counter heights, concealed POS cabling, integrated power docks, ventilated appliance housings, and high-traffic durability.',
  },
  {
    number: '05',
    title: 'Attention to Detail',
    description:
      'Aligned woodgrain continuity, flush shadow gaps, recessed warm LED channels, and clean silicone and scribing finishes.',
  },
  {
    number: '06',
    title: 'Multi-Industry Capability',
    description:
      'Proven versatility spanning luxury homes, hotels, restaurants, cinemas, shopping malls, retail stores, and corporate headquarters.',
  },
];

export const CLIENT_SECTORS = [
  'Hotels & Lodges',
  'Restaurants & Bars',
  'Shopping Centres',
  'Retail Businesses',
  'Property Developers',
  'Homeowners',
  'Commercial Property Managers',
  'Corporate Clients',
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Measure & Brief',
    detail: 'On-site laser dimensions, operational workflow review, and spatial assessment.',
  },
  {
    step: '02',
    title: 'Material & Joinery Spec',
    detail: 'Selection of timber veneers, stone tops, architectural glass, hardware, and LED lighting.',
  },
  {
    step: '03',
    title: 'Workshop Fabrication',
    detail: 'Controlled off-site cutting, edge-banding, assembly, and pre-installation quality checks.',
  },
  {
    step: '04',
    title: 'Precision Installation',
    detail: 'Clean on-site fitting, levelling, lighting alignment, and final snag-free handover.',
  },
];

export const PROJECT_TYPES = [
  'Hospitality Fitting (Hotel, Restaurant or Bar)',
  'Residential Carpentry (Kitchen, Wardrobes or Built-Ins)',
  'Commercial Shopfitting (Mall or Retail Store)',
  'Reception & Front Desk Installation',
  'Custom Cabinetry & Glass Display Joinery',
  'Specialised Illuminated / Interior Fittings',
  'Multi-Unit Property Development',
];
