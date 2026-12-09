import type { Metadata } from 'next';
import { AboutPageContent } from '@/components/pages/AboutPageContent';

export const metadata: Metadata = {
  title: 'About Us — Precision Carpentry, Cabinetry & Interior Fitting',
  description:
    'Learn about AfriFitters, our Lyndhurst workshop craftsmanship, vision, values, quality standards, and integration within the AfriSMME Hub commercial ecosystem.',
};

export default function AboutRoutePage() {
  return <AboutPageContent />;
}
