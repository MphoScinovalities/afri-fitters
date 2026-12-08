export type PortfolioCategory =
  | 'All'
  | 'Hospitality Projects'
  | 'Residential Projects'
  | 'Shopping Centre Projects'
  | 'Retail Installations'
  | 'Reception Areas'
  | 'Custom Cabinetry';

export type AttributionType = 'Design Direction Reference' | 'Joinery & Fit-Out Showcase';

export interface CanonicalCompanyDetails {
  brandName: string;
  legalEntity: string;
  registrationNumber: string;
  vatNumber: string;
  tagline: string;
  coreProposition: string;
  domain: string;
  address: {
    street: string;
    suburb: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
    full: string;
    googleMapsUrl: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  contact: {
    mobileDisplay: string;
    mobileTel: string;
    officeDisplay: string;
    officeTel: string;
    whatsappNumber: string;
    whatsappUrl: string;
    email: string;
    technicalEmail: string;
  };
  operatingHours: string;
  accreditations: string[];
}

export interface CompanyConfig {
  brandName: string;
  legalCompanyName: string;
  registrationNumber: string;
  vatNumber: string;
  physicalAddress: string;
  googleMapsUrl: string;
  primaryMarket: string;
  telephone: string;
  emergencyHotline: string;
  whatsappNumber: string;
  email: string;
  technicalEmail: string;
  operatingHours: string;
  accreditations: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  image: string;
  aspectRatio: 'wide' | 'portrait' | 'square';
  summary: string;
  materials: string[];
  scopeHighlights: string[];
  environment: string;
  attribution: AttributionType;
  attributionNote?: string;
}

export interface FeaturedHighlight {
  id: string;
  eyebrow: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  image: string;
  description: string;
  materials: string;
  attribution: AttributionType;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  image: string;
  deliverables: string[];
  bestFor: string;
  portfolioCategory: Exclude<PortfolioCategory, 'All'>;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  contextTitle: string;
  sector: string;
  image: string;
  materialSpec: string;
  attribution: string;
}

export interface IndustrySectorItem {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  application: string;
  keySpec: string;
}

export interface JoinerySpecProduct {
  id: string;
  modelCode: string;
  name: string;
  division: string;
  dimensions: string;
  substrateAndFinish: string;
  hardwareAndLighting: string;
  leadTime: string;
  status: 'Custom Fabricated' | 'Modular System' | 'Turnkey Fit-Out';
}

export interface CatalogueItem {
  id: string;
  code: string; // CAT-001 .. CAT-093
  indexNumber: number;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  image: string;
  materials: string[];
  application: string;
  dimensionsSpec: string;
  leadTime: string;
  featuredInGsapRail?: 'top' | 'bottom';
}

export type EnquiryStatus =
  | 'NEW'
  | 'QUALIFIED'
  | 'SITE_MEASURE_SCHEDULED'
  | 'QUOTATION_ISSUED'
  | 'APPROVED'
  | 'IN_WORKSHOP'
  | 'COMPLETED'
  | 'CANCELLED';

export interface QuotationEnquiry {
  id: string; // e.g. AFR-2026-1042
  createdAt: string;
  name: string;
  organisation: string;
  email: string;
  telephone: string;
  jobTitle?: string;
  province: string;
  city: string;
  facilityType: string;
  spaceProfile: string;
  projectDescription: string;
  selectedCategories: string[];
  selectedSpecItem?: { id: string; name: string };
  estimatedUnits: number;
  estimatedAreaM2: number;
  preferredFinish: string;
  installationType: 'New Custom Fit-Out' | 'Refurbishment / Upgrade' | 'Multi-Unit Rollout';
  requiredDate: string;
  siteMeasureRequired: boolean;
  lightingAndPowerRequired: boolean;
  budgetRange?: string;
  uploadedFiles?: { name: string; size: string; type: string }[];
  popiaConsent: boolean;
  status: EnquiryStatus;
  adminNotes?: string;
  assignedProjectLead?: string;
}

export interface QuotationItem {
  id: string;
  category:
    | 'Custom Cabinetry & Joinery'
    | 'Stone, Glass & Countertops'
    | 'LED Lighting & Hardware'
    | 'On-Site Fitting Labour'
    | 'Transport & Site Delivery';
  description: string;
  quantity: number;
  unitPriceZar: number;
  totalPriceZar: number;
}

export interface Quotation {
  id: string; // e.g. QUO-2026-042
  enquiryId: string;
  enquiryRef: string;
  customerName: string;
  organisation: string;
  contactEmail: string;
  contactPhone: string;
  projectLocation: string;
  issueDate: string;
  validUntilDate: string;
  status: 'DRAFT' | 'ISSUED' | 'APPROVED' | 'DECLINED' | 'INVOICED';
  items: QuotationItem[];
  subtotalZar: number;
  vatRate: number; // 0.15 for 15% SA VAT
  vatAmountZar: number;
  totalZar: number;
  terms: string[];
  paymentMilestones: {
    milestone: string;
    percentage: number;
    amountZar: number;
  }[];
}

export interface CareContract {
  id: string;
  clientName: string;
  organisation: string;
  facilityLocation: string;
  tier: 'Silver' | 'Gold' | 'Platinum';
  installationsCovered: string;
  inspectionFrequency: 'Bi-Annual (2x/year)' | 'Quarterly (4x/year)' | 'Monthly';
  renewalDate: string;
  status: 'Active' | 'Review Due';
  responseSlaHours: number;
}
