export type PortfolioCategory =
  | 'All'
  | 'Hospitality Projects'
  | 'Residential Projects'
  | 'Shopping Centre Projects'
  | 'Retail Installations'
  | 'Reception Areas'
  | 'Custom Cabinetry';

export type AttributionType = 'Design Direction Reference' | 'Joinery & Fit-Out Showcase';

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

export interface EnquirySubmission {
  id: string;
  referenceCode: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  description: string;
  createdAt: string;
}

export interface CompanyConfig {
  brandName: string;
  tagline: string;
  whatsappNumber: string; // Digits only, e.g. '27820000000' — empty until configured
  phoneDisplay: string;   // Formatted phone or configurable placeholder label
  emailDisplay: string;   // Confirmed email or configurable placeholder label
  workshopLocation: string;
  operatingHours: string;
  enquiryWebhookUrl: string;
  isContactConfirmed: boolean;
}
