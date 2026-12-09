import type { Metadata } from 'next';
import { CatalogueRouteContent } from '@/components/pages/CatalogueRouteContent';

export const metadata: Metadata = {
  title: 'Master Joinery & Shopfitting Catalogue (All 93 Installations)',
  description:
    'Browse all 93 high-definition carpentry, custom cabinetry, reception desk, hospitality bar, retail shopfitting, and kitchen photographs in the AfriFitters Master Catalogue.',
};

export default function CatalogueNextPage() {
  return <CatalogueRouteContent />;
}
