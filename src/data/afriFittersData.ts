import {
  FeaturedHighlight,
  HeroSlide,
  IndustrySectorItem,
  JoinerySpecProduct,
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
    attribution: 'Custom Reception Joinery (CAT-040)',
  },
  {
    id: 'illuminated-island-counter',
    eyebrow: 'Specialised Illuminated Fittings',
    contextTitle: 'Under-Lit Geometric Bar Counter & Perforated Feature Screen',
    sector: 'Commercial Lounges • Hospitality • Corporate Hubs',
    image: '/images/hero/hero-illuminated-island.webp',
    materialSpec: 'CNC Geometric Fascia • Concealed Linear LED • Solid Surface Top',
    attribution: 'Specialised Interior Fitting (CAT-054)',
  },
  {
    id: 'hospitality-dining-fitout',
    eyebrow: 'Hospitality Environments',
    contextTitle: 'Curved Leather Banquettes, Ceiling Lattice & Timber Wall Panelling',
    sector: 'Restaurants • Hotel Dining • Lounges',
    image: '/images/hero/hero-hospitality-dining.webp',
    materialSpec: 'Hardwood Wall Battens • Overhead Timber Grid • Custom Booth Seating',
    attribution: 'Hospitality Interior Fit-Out (CAT-050)',
  },
  {
    id: 'contemporary-kitchen-joinery',
    eyebrow: 'Residential Custom Cabinetry',
    contextTitle: 'Walnut, Frosted Glass & Waterfall Quartz Kitchen Installation',
    sector: 'Luxury Homes • Residential Developments',
    image: '/images/hero/hero-luxury-kitchen.webp',
    materialSpec: 'Warm Walnut Framing • Waterfall White Quartz • Floating Hardwood Shelves',
    attribution: 'Residential Carpentry (CAT-010)',
  },
  {
    id: 'charcoal-timber-lobby',
    eyebrow: 'Corporate & Institutional Receptions',
    contextTitle: 'Matte-Charcoal Waterfall Counter & Structural Timber Wall Joinery',
    sector: 'Commercial Headquarters • Access-Controlled Lobbies',
    image: '/images/hero/hero-charcoal-timber-lobby.webp',
    materialSpec: 'Mitered Matte Anthracite Counter • Engineered Strand Timber Wall Cladding',
    attribution: 'Commercial Reception Fit-Out (CAT-077)',
  },
  {
    id: 'coffered-restaurant-pos',
    eyebrow: 'Hospitality & Retail Shopfitting',
    contextTitle: 'Multi-Tone Hardwood Slat Order Counter & Coffered Timber Bulkhead',
    sector: 'Flagship Restaurants • Concourse Dining • Fast-Casual Venues',
    image: '/images/hero/hero-coffered-restaurant-pos.webp',
    materialSpec: 'Stained Multi-Tone Hardwood Strips • 3D Coffered Ceiling • Dark Stone Top',
    attribution: 'Turnkey Hospitality Shopfitting (CAT-072)',
  },
  {
    id: 'cinema-pastry-bar',
    eyebrow: 'Cinema & Concourse Shopfitting',
    contextTitle: 'High-Gloss Slatted Concourse Café & Curved Glass Pastry Showcase',
    sector: 'Shopping Centres • Cinema Foyers • Patisseries',
    image: '/images/hero/hero-cinema-pastry-bar.webp',
    materialSpec: 'High-Gloss Black Horizontal Slats • Refrigerated Glass Vitrine • Chrome Trim',
    attribution: 'Concourse Retail Installation (CAT-078)',
  },
  {
    id: 'corporate-teal-credenza',
    eyebrow: 'Executive Boardroom Cabinetry',
    contextTitle: 'Wall-to-Wall Matte Teal Boardroom Storage Credenza & Oak Worktop',
    sector: 'Corporate Offices • Executive Suites • Training Centres',
    image: '/images/hero/hero-corporate-teal-credenza.webp',
    materialSpec: 'Super-Matte Architectural Doors • Solid Oak Top • Brushed Bar Handles',
    attribution: 'Custom Corporate Cabinetry (CAT-067)',
  },
  {
    id: 'checkerboard-club-lockers',
    eyebrow: 'Commercial End-of-Trip & Club Joinery',
    contextTitle: 'Architectural Checkerboard Numbered Locker Wall Installation',
    sector: 'Health Clubs • Gyms • Corporate End-of-Trip Facilities',
    image: '/images/hero/hero-checkerboard-lockers.webp',
    materialSpec: 'High-Impact Terracotta & Matte-Black Laminate • Laser Numbering • Heavy Hinges',
    attribution: 'Commercial Locker Systems (CAT-018)',
  },
  {
    id: 'bolstered-teal-reception',
    eyebrow: 'Sculpted Front-Desk Architecture',
    contextTitle: 'Curved Triple-Bolster Upholstered Access Reception Station',
    sector: 'Wellness Clubs • Medical Suites • Boutique Offices',
    image: '/images/hero/hero-bolstered-teal-desk.webp',
    materialSpec: 'Tight-Radius Curved Subframe • Upholstered Bolsters • Solid White Worktop',
    attribution: 'Bespoke Curved Reception (CAT-079)',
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
    bestFor: 'Hotels, Boutique Lodges, Restaurants & Cocktail Bars',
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
    bestFor: 'Luxury Homes, Estates, Apartments & Residential Developments',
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
    bestFor: 'Shopping Malls, Retail Stores, Food Courts & Franchises',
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
    bestFor: 'Corporate Headquarters, Cinemas, Clinics & Health Clubs',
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
    bestFor: 'Executive Offices, Showrooms, Boardrooms & Private Homes',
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
    bestFor: 'Concourses, Flagship Stores, Lounges & Architectural Spaces',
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
    title: 'Matte Charcoal & Warm Oak Kitchenette Joinery',
    category: 'Residential Projects',
    image: '/images/portfolio/res-scullery-cabinetry.webp',
    aspectRatio: 'portrait',
    summary:
      'Contemporary matte-charcoal and warm timber kitchenette featuring a veined marble-look worktop and upstand, recessed microwave bay, black composite sink, and full-height fridge enclosure.',
    materials: ['Matte Charcoal Doors', 'Warm Oak Surround Panelling', 'Veined Stone Worktop & Upstand'],
    scopeHighlights: [
      'Flush refrigerator & overhead microwave housing',
      'Four-drawer soft-close base bank & black sink',
      'Full-height warm oak bulkhead cladding',
    ],
    environment: 'Residential & Executive Studio Kitchen',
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

export const INDUSTRIES_SERVED: IndustrySectorItem[] = [
  {
    id: 'ind-hospitality',
    name: 'Hotels, Lodges & Restaurants',
    subtitle: 'Hospitality Interiors',
    image: '/images/industries/ind-hospitality.webp',
    application:
      'Custom curved dining banquettes, illuminated cocktail bar counters, reception desks, and acoustic timber ceiling latticework.',
    keySpec: 'Commercial-grade contract upholstery, solid hardwoods & warm 2700K LED integration.',
  },
  {
    id: 'ind-shopping-malls',
    name: 'Shopping Centres & Cinemas',
    subtitle: 'High-Traffic Concourses',
    image: '/images/industries/ind-shopping-malls.webp',
    application:
      'Illuminated ticketing & self-service counters, food-court kiosks, curved glass concession showcases, and atrium seating.',
    keySpec: 'Thermoformed solid surfaces, recessed linear LEDs & off-peak mall installation.',
  },
  {
    id: 'ind-corporate-offices',
    name: 'Corporate Offices & Boardrooms',
    subtitle: 'Workplace Architecture',
    image: '/images/industries/ind-corporate-offices.webp',
    application:
      'Executive reception suites, geometric slatted timber partitions, acoustic media walls, pause-area coffee stations, and credenzas.',
    keySpec: 'Flush power/data grommets, acoustic slat backing & precision veneer matching.',
  },
  {
    id: 'ind-retail-stores',
    name: 'Retail Stores & Boutiques',
    subtitle: 'Turnkey Shopfitting',
    image: '/images/industries/ind-retail-stores.webp',
    application:
      'Custom point-of-sale counters, illuminated product shelving walls, refrigerated vitrine surrounds, and lockable stock cabinetry.',
    keySpec: 'High-impact laminate & hardwood finishes engineered for daily retail traffic.',
  },
  {
    id: 'ind-health-clubs',
    name: 'Health Clubs & Commercial Venues',
    subtitle: 'Institutional Durability',
    image: '/images/industries/ind-health-clubs.webp',
    application:
      'Multi-tier numbered locker banks, cantilevered hardwood changing benches, turnstile reception desks, and vanity stations.',
    keySpec: 'Moisture-resistant substrates, heavy-duty hinges & tamper-proof numbering.',
  },
  {
    id: 'ind-residential',
    name: 'Private Residences & Developments',
    subtitle: 'Luxury Home Joinery',
    image: '/images/industries/ind-residential-homes.webp',
    application:
      'Designer kitchens with waterfall quartz islands, sculleries, walk-in wardrobes, wine racks, floating studies, and media units.',
    keySpec: 'Soft-close European hardware, frosted glass doors & seamless ceiling scribing.',
  },
];

export const JOINERY_SPEC_CATALOGUE: JoinerySpecProduct[] = [
  {
    id: 'spec-rec-fluted',
    modelCode: 'AF-REC-01',
    name: 'Curved Fluted Oak & Veined Quartz Reception Desk',
    division: 'Reception & Front Desk Installations',
    dimensions: '2800–4800mm Span × 1100mm Riser Height',
    substrateAndFinish: 'Solid European Oak Vertical Battens + 20mm Mitered Veined Quartz',
    hardwareAndLighting: 'Concealed Cable Tray, Soft-Close Pedestals & 2700K Toe-Kick LED',
    leadTime: '14–21 Working Days',
    status: 'Custom Fabricated',
  },
  {
    id: 'spec-cin-kiosk',
    modelCode: 'AF-COM-02',
    name: 'Illuminated Concourse Ticketing & Self-Service Station',
    division: 'Commercial Shopfitting',
    dimensions: 'Modular 1800–6500mm × 950mm Ergonomic Counter',
    substrateAndFinish: 'Moisture-Resistant Commercial MDF + Thermoformed Solid Surface',
    hardwareAndLighting: 'CNC Touchscreen Cutouts, Recessed Horizontal LED Diffuser Channels',
    leadTime: '18–25 Working Days',
    status: 'Turnkey Fit-Out',
  },
  {
    id: 'spec-glass-vitrine',
    modelCode: 'AF-CAB-03',
    name: 'Wall-Mounted Framed Glass Display Cabinetry Suite',
    division: 'Custom Cabinetry & Joinery',
    dimensions: '2400–3600mm Width × 1200–2400mm Height × 400mm Depth',
    substrateAndFinish: 'Dark Walnut Architectural Veneer + 6mm Toughened Clear/Smoked Glass',
    hardwareAndLighting: 'Concealed Vertical Warm LED Shelf Strips & Soft-Close Euro Hinges',
    leadTime: '12–18 Working Days',
    status: 'Custom Fabricated',
  },
  {
    id: 'spec-kit-waterfall',
    modelCode: 'AF-RES-04',
    name: 'Contemporary Walnut & Waterfall Quartz Kitchen System',
    division: 'Residential Carpentry',
    dimensions: 'Custom L-Shape / Galley + 2400–3200mm Waterfall Island',
    substrateAndFinish: 'Bookmatched Walnut Woodgrain, Matte Super-White & Engineered Quartz',
    hardwareAndLighting: 'Handleless Finger-Pull Channels, Full-Extension Soft-Close Runners',
    leadTime: '15–22 Working Days',
    status: 'Turnkey Fit-Out',
  },
  {
    id: 'spec-hosp-banquette',
    modelCode: 'AF-HOS-05',
    name: 'Commercial Restaurant Banquette & Fluted Acoustic Wall',
    division: 'Hospitality Fitting',
    dimensions: 'Custom Linear / Curved Radius Booths (450mm Seat Height)',
    substrateAndFinish: 'Hardwood Structural Framing, Acoustic Slats & Contract Leatherette',
    hardwareAndLighting: 'Flush Plinth Guest Power Outlets & Integrated Planter Trough',
    leadTime: '14–20 Working Days',
    status: 'Custom Fabricated',
  },
  {
    id: 'spec-res-wardrobe',
    modelCode: 'AF-RES-06',
    name: 'Full-Height Walk-In & Built-In Wardrobe Organiser Wall',
    division: 'Residential Carpentry',
    dimensions: 'Floor-to-Ceiling Scribed (Up to 3000mm High × Custom Span)',
    substrateAndFinish: 'Textured Walnut / Oak Carcass + Matte Doors or Fluted Glass',
    hardwareAndLighting: 'Dual 6-Drawer Banks, Illuminated Hanging Rails & Cornice Trim',
    leadTime: '10–16 Working Days',
    status: 'Modular System',
  },
  {
    id: 'spec-corp-coffee',
    modelCode: 'AF-CAB-07',
    name: 'Corporate Pause-Area Coffee & Appliance Joinery Unit',
    division: 'Custom Cabinetry & Joinery',
    dimensions: '2600–3400mm Width × 2200mm Full-Height Tower',
    substrateAndFinish: 'Warm Oak Structural Frame, Matte Ivory Doors & Glass Splashback',
    hardwareAndLighting: 'Ventilated Dual Microwave & Fridge Housing + Under-Pelmet LED',
    leadTime: '10–15 Working Days',
    status: 'Modular System',
  },
  {
    id: 'spec-club-lockers',
    modelCode: 'AF-COM-08',
    name: 'Commercial Numbered Timber Lockers & Cantilevered Bench',
    division: 'Specialised Interior Fittings',
    dimensions: '3-Tier Modular Banks × 450mm Depth + Slatted Hardwood Bench',
    substrateAndFinish: 'Structural Strand / Melamine Doors + Stained Solid Hardwood Bench',
    hardwareAndLighting: 'Laser-Cut Powder-Coated Number Plates & Cam/RFID Lock Ready',
    leadTime: '15–21 Working Days',
    status: 'Turnkey Fit-Out',
  },
];
