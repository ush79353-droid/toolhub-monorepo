import type { ToolPageDetail } from '@/tools/page-detail';
import { CoronavirusSwissCheeseGuideArticle } from './CoronavirusSwissCheeseGuideArticle';
import { SWISS_CHEESE_FAQS, SWISS_CHEESE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational Swiss-cheese layers of coronavirus protection for two people — qualitative only, not an infection probability.',
  asideAriaLabel: 'Interactive Swiss Cheese coronavirus protection explainer',
  tocItems: SWISS_CHEESE_TOC_ITEMS,
  GuideArticle: CoronavirusSwissCheeseGuideArticle,
  faqs: SWISS_CHEESE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

