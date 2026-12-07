import type { ToolPageDetail } from '@/tools/page-detail';
import { LinearInchesGuideArticle } from './LinearInchesGuideArticle';
import { LI_FAQS, LI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate linear inches by adding length, width, and height. Convert inches, feet, centimeters, millimeters, and meters for luggage size checks.',
  asideAriaLabel: 'Interactive Linear Inches Calculator',
  tocItems: LI_TOC_ITEMS,
  GuideArticle: LinearInchesGuideArticle,
  faqs: LI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

