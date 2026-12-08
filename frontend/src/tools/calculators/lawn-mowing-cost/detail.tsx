import type { ToolPageDetail } from '@/tools/page-detail';
import { LawnMowingCostGuideArticle } from './LawnMowingCostGuideArticle';
import { LAWN_MOWING_COST_FAQS, LAWN_MOWING_COST_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate lawn mowing cost or mower efficiency and time in PKR.',
  asideAriaLabel: 'Interactive Lawn Mowing Cost Calculator',
  tocItems: LAWN_MOWING_COST_TOC,
  GuideArticle: LawnMowingCostGuideArticle,
  faqs: LAWN_MOWING_COST_FAQS,
  countryRules: null,
};
