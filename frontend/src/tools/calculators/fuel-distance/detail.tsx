import type { ToolPageDetail } from '@/tools/page-detail';
import { FuelDistanceGuideArticle } from './FuelDistanceGuideArticle';
import { FD_FAQS, FD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how far your vehicle can travel from fuel quantity and fuel efficiency—in kilometers or miles.',
  asideAriaLabel: 'Interactive Fuel Distance Calculator',
  tocItems: FD_TOC_ITEMS,
  GuideArticle: FuelDistanceGuideArticle,
  faqs: FD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

