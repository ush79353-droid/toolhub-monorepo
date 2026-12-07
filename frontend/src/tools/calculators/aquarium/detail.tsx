import type { ToolPageDetail } from '@/tools/page-detail';
import { AquariumGuideArticle } from './AquariumGuideArticle';
import { AQ_FAQS, AQ_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate geometric aquarium volume for rectangular, cube, bow-front, corner, and cylindrical tanks—with clear formulas and unit conversions.',
  asideAriaLabel: 'Interactive Aquarium Calculator',
  tocItems: AQ_TOC_ITEMS,
  GuideArticle: AquariumGuideArticle,
  faqs: AQ_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

