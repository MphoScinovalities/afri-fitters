import { CompanyConfig } from '../types';

const envWhatsapp = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '';
const envPhone = (import.meta.env.VITE_CONTACT_PHONE as string | undefined)?.trim() || '';
const envEmail = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '';
const envLocation = (import.meta.env.VITE_WORKSHOP_LOCATION as string | undefined)?.trim() || '';
const envWebhook = (import.meta.env.VITE_ENQUIRY_WEBHOOK_URL as string | undefined)?.trim() || '';

export const DEFAULT_COMPANY_CONFIG: CompanyConfig = {
  brandName: 'AFRI FITTERS',
  tagline: 'Crafting Spaces. Creating Experiences.',
  whatsappNumber: envWhatsapp,
  phoneDisplay: envPhone || '[Configure Official Telephone Number]',
  emailDisplay: envEmail || '[Configure Official Enquiries Email]',
  workshopLocation: envLocation || '[Configure Workshop & Showroom Address]',
  operatingHours: 'Mon – Fri: 08:00 – 17:00 | Sat: By Appointment',
  enquiryWebhookUrl: envWebhook,
  isContactConfirmed: Boolean(envWhatsapp || envPhone || envEmail),
};

const STORAGE_KEY = 'afri_fitters_company_config_v1';

export function getCompanyConfig(): CompanyConfig {
  if (typeof window === 'undefined') {
    return DEFAULT_COMPANY_CONFIG;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<CompanyConfig>;
      const merged: CompanyConfig = {
        ...DEFAULT_COMPANY_CONFIG,
        ...parsed,
      };
      merged.isContactConfirmed = Boolean(
        merged.whatsappNumber.trim() ||
          (merged.phoneDisplay && !merged.phoneDisplay.startsWith('[')) ||
          (merged.emailDisplay && !merged.emailDisplay.startsWith('['))
      );
      return merged;
    }
  } catch {
    // Ignore storage read errors and fall back to default config
  }
  return DEFAULT_COMPANY_CONFIG;
}

export function saveCompanyConfig(updates: Partial<CompanyConfig>): CompanyConfig {
  const current = getCompanyConfig();
  const sanitizedWhatsapp = (updates.whatsappNumber ?? current.whatsappNumber).replace(/[^\d]/g, '');
  const next: CompanyConfig = {
    ...current,
    ...updates,
    whatsappNumber: sanitizedWhatsapp,
  };
  next.isContactConfirmed = Boolean(
    next.whatsappNumber ||
      (next.phoneDisplay && !next.phoneDisplay.startsWith('[')) ||
      (next.emailDisplay && !next.emailDisplay.startsWith('['))
  );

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
    projectType?: string;
    description?: string;
    referenceCode?: string;
  }
): string | null {
  const cleanDigits = whatsappDigits.replace(/[^\d]/g, '');
  if (!cleanDigits) {
    return null;
  }

  const lines = [
    '*AFRI FITTERS — Website Project Enquiry*',
    payload.referenceCode ? `Reference: ${payload.referenceCode}` : '',
    payload.name ? `Client Name: ${payload.name}` : '',
    payload.projectType ? `Project Category: ${payload.projectType}` : '',
    payload.description ? `Project Scope: ${payload.description}` : 'Hello Afri Fitters, I would like to request a quotation for a custom carpentry / interior-fitting project.',
  ].filter(Boolean);

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
