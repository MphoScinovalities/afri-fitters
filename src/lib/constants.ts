import { CanonicalCompanyDetails } from '../types';

/**
 * SINGLE SOURCE OF TRUTH — AFRI FITTERS CANONICAL BUSINESS IDENTITY
 * Aligned directly with the group contact & legal specifications established in the Afri Fans (VentAxis) platform.
 */
export const COMPANY_DETAILS: CanonicalCompanyDetails = {
  brandName: 'AFRI FITTERS',
  legalEntity: 'Afri Fitters (Pty) Ltd',
  registrationNumber: '2024 / 489210 / 07',
  vatNumber: '4920281902',
  tagline: 'Crafting Spaces. Creating Experiences.',
  coreProposition:
    'Custom carpentry, bespoke cabinetry, commercial shopfitting, reception counters, and turnkey interior-fitting solutions across Gauteng and South Africa.',
  domain: 'https://afrifitters.co.za',
  address: {
    street: '77 Wilmington Crescent',
    suburb: 'Lyndhurst',
    city: 'Johannesburg',
    province: 'Gauteng',
    postalCode: '2192',
    country: 'South Africa',
    full: '77 Wilmington Crescent, Lyndhurst, Johannesburg, Gauteng, 2192, South Africa',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=77+Wilmington+Crescent,+Lyndhurst,+Johannesburg,+2192,+South+Africa',
    coordinates: {
      lat: -26.1268,
      lng: 28.1014,
    },
  },
  contact: {
    mobileDisplay: '083 432 8394',
    mobileTel: '+27834328394',
    officeDisplay: '011 346 5018',
    officeTel: '+27113465018',
    whatsappNumber: '27834328394',
    whatsappUrl: 'https://wa.me/27834328394',
    email: 'info@afrismmehub.co.za',
    technicalEmail: 'info@afrismmehub.co.za',
  },
  operatingHours:
    'Monday – Friday: 07:30 – 17:00 (SAST) | After-Hours & Phased Shopfitting Available for Commercial Venues',
  accreditations: [
    'SANS 10400 Architectural & Building Interior Fit-Out Aligned',
    'SANS 10142-1 Certified Electrical Integration for Illuminated Cabinetry',
    'OHSAct 85 of 1993 Commercial Site Health & Safety Compliant',
    'SABS Commercial-Grade Board, Hardwood & Architectural Glazing Specs',
  ],
};
