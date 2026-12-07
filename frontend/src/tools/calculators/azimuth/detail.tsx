import type { ToolPageDetail } from '@/tools/page-detail';
import { AzimuthGuideArticle } from './AzimuthGuideArticle';
import { AZ_FAQS, AZ_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute great-circle distance and initial azimuth between two latitude/longitude points on a spherical Earth.',
  asideAriaLabel: 'Interactive Azimuth Calculator',
  tocItems: AZ_TOC_ITEMS,
  GuideArticle: AzimuthGuideArticle,
  faqs: AZ_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

