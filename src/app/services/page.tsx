import type { Metadata } from 'next';
import { ServicesPageContent } from '@/components/pages/ServicesPageContent';

export const metadata: Metadata = {
  title: 'Our Services — Hospitality, Residential, Shopfitting & Reception Joinery',
  description:
    'Explore AfriFitters’ six specialist divisions: Hospitality Fitting, Residential Carpentry, Commercial Shopfitting, Reception Counters, Custom Cabinetry, and Specialised Interior Fittings.',
};

export default function ServicesRoutePage() {
  return <ServicesPageContent />;
}
