import type { ToolPageDetail } from '@/tools/page-detail';
import { BabyCostGuideArticle } from './BabyCostGuideArticle';
import { BABY_COST_FAQS, BABY_COST_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate nursery, feeding, bath, transportation, and other one-time baby expenses in one budget.',
  asideAriaLabel: 'Interactive Cost of Having a Baby Calculator',
  tocItems: BABY_COST_TOC_ITEMS,
  GuideArticle: BabyCostGuideArticle,
  faqs: BABY_COST_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

