import { CompanyConfig } from '../types';
import { COMPANY_DETAILS } from '../lib/constants';

export const DEFAULT_COMPANY_CONFIG: CompanyConfig = {
  brandName: COMPANY_DETAILS.brandName,
  legalCompanyName: COMPANY_DETAILS.legalEntity,
  registrationNumber: COMPANY_DETAILS.registrationNumber,
  vatNumber: COMPANY_DETAILS.vatNumber,
  physicalAddress: COMPANY_DETAILS.address.full,
  googleMapsUrl: COMPANY_DETAILS.address.googleMapsUrl,
  primaryMarket: 'Gauteng, South Africa (Johannesburg, Ekurhuleni, Pretoria, Midrand & Vaal)',
  telephone: COMPANY_DETAILS.contact.officeDisplay,
  emergencyHotline: COMPANY_DETAILS.contact.mobileDisplay,
  whatsappNumber: COMPANY_DETAILS.contact.whatsappNumber,
  email: COMPANY_DETAILS.contact.email,
  technicalEmail: COMPANY_DETAILS.contact.technicalEmail,
  operatingHours: COMPANY_DETAILS.operatingHours,
  accreditations: COMPANY_DETAILS.accreditations,
};

const STORAGE_KEY = 'afri_fitters_company_config_v3';

export function getCompanyConfig(): CompanyConfig {
  if (typeof window === 'undefined') {
    return DEFAULT_COMPANY_CONFIG;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_COMPANY_CONFIG, ...JSON.parse(saved) };
    }
  } catch {
    // Fall back to canonical default
  }
  return DEFAULT_COMPANY_CONFIG;
}

export function saveCompanyConfig(config: CompanyConfig): CompanyConfig {
  const next: CompanyConfig = {
    ...DEFAULT_COMPANY_CONFIG,
    ...config,
    whatsappNumber: (config.whatsappNumber || COMPANY_DETAILS.contact.whatsappNumber).replace(/[^\d]/g, ''),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  }
  return next;
}

export function resetCompanyConfig(): CompanyConfig {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return DEFAULT_COMPANY_CONFIG;
}

export function buildWhatsAppEnquiryUrl(
  whatsappDigits: string,
  payload: {
    name?: string;
    organisation?: string;
    projectType?: string;
    description?: string;
    referenceCode?: string;
  }
): string {
  const cleanDigits =
    whatsappDigits.replace(/[^\d]/g, '') || COMPANY_DETAILS.contact.whatsappNumber;

  const lines = [
    '*AFRI FITTERS — Website Project Enquiry*',
    payload.referenceCode ? `Reference: ${payload.referenceCode}` : '',
    payload.name
      ? `Client: ${payload.name}${payload.organisation ? ` (${payload.organisation})` : ''}`
      : '',
    payload.projectType ? `Category: ${payload.projectType}` : '',
    payload.description
      ? `Project Scope: ${payload.description}`
      : 'Hello Afri Fitters, I would like to request a quotation for a custom carpentry / interior-fitting project.',
  ].filter(Boolean);

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
