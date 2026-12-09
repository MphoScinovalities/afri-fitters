import type { Metadata } from 'next';
import { ContactPageContent } from '@/components/pages/ContactPageContent';

export const metadata: Metadata = {
  title: 'Contact Us & Request a Quote — Lyndhurst, Johannesburg',
  description:
    'Contact AfriFitters at 77 Wilmington Crescent, Lyndhurst, Johannesburg. Call 011 346 5018 or 083 432 8394, email info@afrismmehub.co.za, or submit a custom carpentry & shopfitting enquiry online.',
};

export default function ContactRoutePage() {
  return <ContactPageContent />;
}
