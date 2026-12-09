import type { ToolPageDetail } from '@/tools/page-detail';
import { PercentToGoalGuideArticle } from './PercentToGoalGuideArticle';
import { PTG_FAQS, PTG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'See how far you are toward a target — percent achieved, remaining amount, and a simple progress bar.',
  asideAriaLabel: 'Interactive Percent to Goal Calculator',
  tocItems: PTG_TOC_ITEMS,
  GuideArticle: PercentToGoalGuideArticle,
  faqs: PTG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
