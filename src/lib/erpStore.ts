import {
  CareContract,
  JoinerySpecProduct,
  Quotation,
  QuotationEnquiry,
} from '../types';
import { JOINERY_SPEC_CATALOGUE } from '../data/afriFittersData';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || '';
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project')
);

const ENQUIRIES_KEY = 'afri_fitters_erp_enquiries_v1';
const QUOTATIONS_KEY = 'afri_fitters_erp_quotations_v1';
const CONTRACTS_KEY = 'afri_fitters_erp_contracts_v1';
const SPECS_KEY = 'afri_fitters_erp_specs_v1';

const INITIAL_DEMO_ENQUIRIES: QuotationEnquiry[] = [
  {
    id: 'AFR-2026-1042',
    createdAt: '2026-11-28T09:15:00Z',
    name: 'Lerato Mokoena',
    organisation: 'Sandton Boutique Hotel & Conference Suites',
    email: 'procurement@sandtonsuites.co.za',
    telephone: '+27 82 419 8820',
    jobTitle: 'Hospitality Operations Director',
    province: 'Gauteng',
    city: 'Johannesburg / Sandton & Rosebank',
    facilityType: 'Hospitality (Hotel / Lodge / Restaurant)',
    spaceProfile: 'Main Hotel Lobby & Ground-Floor Cocktail Bar (380 m²)',
    projectDescription:
      'Custom curved fluted oak & veined quartz reception desk with warm concealed LED kick-lighting, plus 8-metre hospitality bar counter and illuminated bottle shelving.',
    selectedCategories: ['Hospitality Fitting', 'Reception & Front Desk Installations'],
    estimatedUnits: 4,
    estimatedAreaM2: 380,
    preferredFinish: 'Fluted European Oak, Veined Quartz & Warm 2700K LED',
    installationType: 'New Custom Fit-Out',
    requiredDate: '2027-01-20',
    siteMeasureRequired: true,
    lightingAndPowerRequired: true,
    budgetRange: 'R250,000 – R500,000',
    popiaConsent: true,
    status: 'SITE_MEASURE_SCHEDULED',
    assignedProjectLead: 'Master Joinery Estimator (Lyndhurst Depot)',
    adminNotes: 'Laser site measurement booked for Wednesday 10:00 at Sandton lobby.',
  },
  {
    id: 'AFR-2026-1045',
    createdAt: '2026-12-01T13:40:00Z',
    name: 'Pieter Badenhorst',
    organisation: 'Menlyn Retail Concourse Management',
    email: 'p.badenhorst@menlynretail.co.za',
    telephone: '+27 12 348 9100',
    jobTitle: 'Centre Tenant Fit-Out Manager',
    province: 'Gauteng',
    city: 'Pretoria / Centurion & Menlyn',
    facilityType: 'Shopping Centre / Cinema / Retail Store',
    spaceProfile: 'Concourse Self-Service Ticketing & Concession Node',
    projectDescription:
      'Illuminated solid-surface self-service ticketing counter housing 5 touch terminals with recessed horizontal LED fascia strips and rear lockable storage.',
    selectedCategories: ['Commercial Shopfitting', 'Specialised Interior Fittings'],
    estimatedUnits: 2,
    estimatedAreaM2: 145,
    preferredFinish: 'Thermoformed Solid Surface, Matte Charcoal & Linear LED',
    installationType: 'Refurbishment / Upgrade',
    requiredDate: '2027-01-15',
    siteMeasureRequired: true,
    lightingAndPowerRequired: true,
    budgetRange: 'R150,000 – R300,000',
    popiaConsent: true,
    status: 'QUOTATION_ISSUED',
    assignedProjectLead: 'Commercial Shopfitting Lead',
    adminNotes: 'Quotation QUO-2026-041 issued; night-shift mall installation window approved.',
  },
  {
    id: 'AFR-2026-1049',
    createdAt: '2026-12-04T11:20:00Z',
    name: 'Naledi Khumalo',
    organisation: 'Waterfall Equestrian Private Residence',
    email: 'naledi.k@khumalofamily.co.za',
    telephone: '+27 83 902 4412',
    jobTitle: 'Homeowner',
    province: 'Gauteng',
    city: 'Midrand & Waterfall Corridor',
    facilityType: 'Residential Home / Luxury Estate',
    spaceProfile: 'Open-Plan Kitchen, Scullery & Master Walk-In Wardrobe',
    projectDescription:
      'Complete handleless walnut & matte-white kitchen with waterfall quartz island, frosted glass upper doors, pantry wine rack, and floor-to-ceiling master dressing room.',
    selectedCategories: ['Residential Carpentry', 'Custom Cabinetry & Joinery'],
    estimatedUnits: 1,
    estimatedAreaM2: 110,
    preferredFinish: 'Natural African Walnut, Matte Ivory & Waterfall White Quartz',
    installationType: 'New Custom Fit-Out',
    requiredDate: '2027-02-01',
    siteMeasureRequired: true,
    lightingAndPowerRequired: true,
    budgetRange: 'R150,000 – R300,000',
    popiaConsent: true,
    status: 'QUALIFIED',
    assignedProjectLead: 'Residential Joinery Designer',
    adminNotes: 'Client selected walnut grain & quartz samples; preparing 3D layout & BOQ.',
  },
];

const INITIAL_DEMO_QUOTATIONS: Quotation[] = [
  {
    id: 'QUO-2026-041',
    enquiryId: 'AFR-2026-1045',
    enquiryRef: 'AFR-2026-1045',
    customerName: 'Pieter Badenhorst',
    organisation: 'Menlyn Retail Concourse Management',
    contactEmail: 'p.badenhorst@menlynretail.co.za',
    contactPhone: '+27 12 348 9100',
    projectLocation: 'Menlyn, Pretoria East, Gauteng',
    issueDate: '2026-12-02',
    validUntilDate: '2027-01-02',
    status: 'ISSUED',
    items: [
      {
        id: 'item-1',
        category: 'Custom Cabinetry & Joinery',
        description:
          '6.4m Illuminated Self-Service Ticketing Counter Carcass (Moisture-Resistant Commercial MDF, CNC Kiosk Cutouts & Lockable Rear Pedestals)',
        quantity: 1,
        unitPriceZar: 94500,
        totalPriceZar: 94500,
      },
      {
        id: 'item-2',
        category: 'Stone, Glass & Countertops',
        description:
          'Seamless Curved Solid-Surface Countertop & Routed Front Fascia Cladding with Radiused Returns',
        quantity: 1,
        unitPriceZar: 46000,
        totalPriceZar: 46000,
      },
      {
        id: 'item-3',
        category: 'LED Lighting & Hardware',
        description:
          'Recessed Horizontal Aluminium LED Diffuser Channels, 24V MeanWell Commercial Drivers, Blum Soft-Close Hinges & Cable Grommets',
        quantity: 1,
        unitPriceZar: 19500,
        totalPriceZar: 19500,
      },
      {
        id: 'item-4',
        category: 'On-Site Fitting Labour',
        description:
          'Scheduled After-Hours Shopping Centre Installation, Laser Levelling, Scribing & Final Snag-Free Handover',
        quantity: 1,
        unitPriceZar: 24000,
        totalPriceZar: 24000,
      },
      {
        id: 'item-5',
        category: 'Transport & Site Delivery',
        description:
          'Blanket-Wrapped Joinery Transport from Lyndhurst Workshop to Menlyn Site & Packaging Removal',
        quantity: 1,
        unitPriceZar: 4800,
        totalPriceZar: 4800,
      },
    ],
    subtotalZar: 188800,
    vatRate: 0.15,
    vatAmountZar: 28320,
    totalZar: 217120,
    terms: [
      'Validity: 30 days from date of issue.',
      'All custom cabinetry is pre-assembled and quality-inspected at our Lyndhurst, Johannesburg workshop prior to dispatch.',
      'Hardware carries manufacturer lifetime soft-close warranty; workmanship guaranteed for 24 months.',
      'Payment terms: 50% deposit upon order confirmation, 30% prior to site dispatch, 20% upon practical handover.',
    ],
    paymentMilestones: [
      {
        milestone: '50% Material & Workshop Fabrication Deposit',
        percentage: 50,
        amountZar: 108560,
      },
      {
        milestone: '30% Workshop Completion & Site Delivery',
        percentage: 30,
        amountZar: 65136,
      },
      {
        milestone: '20% Final On-Site Fitting & Handover Sign-Off',
        percentage: 20,
        amountZar: 43424,
      },
    ],
  },
];

const INITIAL_DEMO_CONTRACTS: CareContract[] = [
  {
    id: 'SLA-2026-009',
    clientName: 'Gareth Ndlovu',
    organisation: 'Rosebank Atrium Hotel & Dining Group',
    facilityLocation: 'Rosebank, City of Johannesburg',
    tier: 'Platinum',
    installationsCovered: 'Reception Desk, 3 Bar Counters, Timber Banquettes & Acoustic Bulkheads',
    inspectionFrequency: 'Quarterly (4x/year)',
    renewalDate: '2027-03-31',
    status: 'Active',
    responseSlaHours: 12,
  },
  {
    id: 'SLA-2026-014',
    clientName: 'chanel Oosthuizen',
    organisation: 'Bedfordview Corporate Park Management',
    facilityLocation: 'Bedfordview, Ekurhuleni',
    tier: 'Gold',
    installationsCovered: 'Lobby Glass Display Cabinetry, 4 Pause-Area Coffee Stations & Boardroom Credenzas',
    inspectionFrequency: 'Bi-Annual (2x/year)',
    renewalDate: '2027-06-15',
    status: 'Active',
    responseSlaHours: 24,
  },
];

function getLocalItem<T>(key: string, defaultVal: T): T {
  if (typeof window === 'undefined') return defaultVal;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(defaultVal));
      return defaultVal;
    }
    return JSON.parse(raw) as T;
  } catch {
    return defaultVal;
  }
}

function setLocalItem<T>(key: string, val: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchEnquiries(): Promise<QuotationEnquiry[]> {
  return getLocalItem<QuotationEnquiry[]>(ENQUIRIES_KEY, INITIAL_DEMO_ENQUIRIES);
}

export async function submitEnquiry(
  enquiry: Omit<QuotationEnquiry, 'id' | 'createdAt' | 'status'>
): Promise<QuotationEnquiry> {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const fullEnquiry: QuotationEnquiry = {
    ...enquiry,
    id: `AFR-${new Date().getFullYear()}-${randomSuffix}`,
    createdAt: new Date().toISOString(),
    status: 'NEW',
  };

  if (isSupabaseConfigured) {
    try {
      await fetch(`${supabaseUrl}/rest/v1/afri_fitters_enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify(fullEnquiry),
      });
    } catch {
      // Graceful fallback to local ERP repository
    }
  }

  const existing = getLocalItem<QuotationEnquiry[]>(ENQUIRIES_KEY, INITIAL_DEMO_ENQUIRIES);
  setLocalItem(ENQUIRIES_KEY, [fullEnquiry, ...existing]);
  return fullEnquiry;
}

export async function updateEnquiryStatus(
  id: string,
  status: QuotationEnquiry['status'],
  notes?: string
): Promise<void> {
  const existing = getLocalItem<QuotationEnquiry[]>(ENQUIRIES_KEY, INITIAL_DEMO_ENQUIRIES);
  const updated = existing.map((item) =>
    item.id === id ? { ...item, status, ...(notes ? { adminNotes: notes } : {}) } : item
  );
  setLocalItem(ENQUIRIES_KEY, updated);
}

export async function fetchQuotations(): Promise<Quotation[]> {
  return getLocalItem<Quotation[]>(QUOTATIONS_KEY, INITIAL_DEMO_QUOTATIONS);
}

export async function saveQuotation(quote: Quotation): Promise<void> {
  const existing = getLocalItem<Quotation[]>(QUOTATIONS_KEY, INITIAL_DEMO_QUOTATIONS);
  const idx = existing.findIndex((q) => q.id === quote.id);
  const updated =
    idx >= 0 ? existing.map((q) => (q.id === quote.id ? quote : q)) : [quote, ...existing];
  setLocalItem(QUOTATIONS_KEY, updated);
}

export async function fetchCareContracts(): Promise<CareContract[]> {
  return getLocalItem<CareContract[]>(CONTRACTS_KEY, INITIAL_DEMO_CONTRACTS);
}

export async function fetchJoinerySpecs(): Promise<JoinerySpecProduct[]> {
  return getLocalItem<JoinerySpecProduct[]>(SPECS_KEY, JOINERY_SPEC_CATALOGUE);
}
