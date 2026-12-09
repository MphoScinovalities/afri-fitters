import { CanonicalCompanyDetails } from '../types';

/**
 * SINGLE SOURCE OF TRUTH — AFRIFITTERS BUSINESS IDENTITY
 * Part of the AfriSMME Hub & Cane Africa quality ecosystem.
 * Confirmed contact details provided by client; unconfirmed legal/certification numbers use explicit placeholders.
 */
export const COMPANY_DETAILS: CanonicalCompanyDetails = {
  brandName: 'AFRIFITTERS',
  legalEntity: 'AfriFitters (AfriSMME Hub Specialist Division)',
  registrationNumber: '[Company Registration Placeholder — To Be Confirmed]',
  vatNumber: '[VAT Number Placeholder — To Be Confirmed]',
  tagline: 'Precision Carpentry, Custom Cabinetry & Commercial Interior Fitting.',
  coreProposition:
    'Bespoke carpentry, custom cabinetry, commercial shopfitting, reception counters, and architectural interior-fitting solutions for residential, hospitality, and commercial environments.',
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
    'Monday – Friday: 07:30 – 17:00 (SAST) | Phased Daytime & Scheduled Maintenance Windows for Active Commercial Venues',
  accreditations: [
    'Workshop Pre-Assembly & Dimensional Quality Verification',
    'Commercial-Grade Timber, Veneer, Solid Surface & Glazing Integration',
    'Phased On-Site Fitting Coordinated Around Client Operating Hours',
    '[Trade Certification / Industry Membership Placeholder — To Be Supplied]',
  ],
};

export const ECOSYSTEM_PARTNERS = [
  {
    name: 'AfriSMME Hub',
    role: 'Hospitality & Commercial Support Ecosystem',
    url: 'https://hospitality.afrismme.com',
  },
  {
    name: 'Cane Africa',
    role: 'Luxury Woven & Hospitality Seating',
    url: 'https://www.caneafrica.co.za/',
  },
  {
    name: 'The Wood Doctor',
    role: 'Artisanal Timber & Furniture Restoration',
    url: 'https://wooddoctor.co.za/',
  },
  {
    name: 'AfriShades',
    role: 'Commercial Cantilever & Terrace Shading',
    url: 'https://afrishades.co.za/',
  },
  {
    name: 'Scinovalities',
    role: 'Digital, Engineering & AI Technology Partner',
    url: 'https://scinovalities.co.za/',
  },
];
