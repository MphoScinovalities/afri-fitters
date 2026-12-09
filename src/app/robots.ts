import { MetadataRoute } from 'next';
import { COMPANY_DETAILS } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${COMPANY_DETAILS.domain}/sitemap.xml`,
  };
}
