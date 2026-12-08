import type { ToolPageDetail } from '@/tools/page-detail';
import { MileageGuideArticle } from './MileageGuideArticle';
import { MILEAGE_FAQS, MILEAGE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate car travel distance (miles and kilometers) and driving time between two places using OpenStreetMap geocoding and OSRM routing — approximate, not live traffic.',
  asideAriaLabel: 'Interactive Mileage Calculator',
  tocItems: MILEAGE_TOC_ITEMS,
  GuideArticle: MileageGuideArticle,
  faqs: MILEAGE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
