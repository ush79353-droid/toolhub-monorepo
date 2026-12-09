import type { ToolPageDetail } from '@/tools/page-detail';
import { SlopePercentageGuideArticle } from './SlopePercentageGuideArticle';
import { SP_FAQS, SP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert rise and run into slope percentage and degrees — or work backwards from an angle or percent grade.',
  asideAriaLabel: 'Interactive Slope Percentage Calculator',
  tocItems: SP_TOC_ITEMS,
  GuideArticle: SlopePercentageGuideArticle,
  faqs: SP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
