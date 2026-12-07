import type { ToolPageDetail } from '@/tools/page-detail';
import { CostPerMinuteGuideArticle } from './CostPerMinuteGuideArticle';
import { COST_PER_MINUTE_FAQS, COST_PER_MINUTE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the cost per minute, hour, or second using total cost and duration.',
  asideAriaLabel: 'Interactive Cost per Minute Calculator',
  tocItems: COST_PER_MINUTE_TOC_ITEMS,
  GuideArticle: CostPerMinuteGuideArticle,
  faqs: COST_PER_MINUTE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

