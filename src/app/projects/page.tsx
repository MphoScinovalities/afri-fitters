import type { Metadata } from 'next';
import { ProjectsPageContent } from '@/components/pages/ProjectsPageContent';

export const metadata: Metadata = {
  title: 'Projects & Portfolio — Commercial, Hospitality & Residential Joinery',
  description:
    'Browse AfriFitters’ project portfolio across hospitality interiors, shopping centres, retail installations, reception counters, kitchens, and custom cabinetry.',
};

export default function ProjectsRoutePage() {
  return <ProjectsPageContent />;
}
