import { QuotationEnquiry } from '../types';

const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project')
);

const ENQUIRIES_KEY = 'afri_fitters_enquiries_v2';

function getLocalEnquiries(): QuotationEnquiry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ENQUIRIES_KEY);
    return raw ? (JSON.parse(raw) as QuotationEnquiry[]) : [];
  } catch {
    return [];
  }
}

function setLocalEnquiries(items: QuotationEnquiry[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(items));
  } catch {
    // Ignore localStorage quota errors
  }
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
      // Graceful fallback to local storage
    }
  }

  const existing = getLocalEnquiries();
  setLocalEnquiries([fullEnquiry, ...existing]);
  return fullEnquiry;
}
