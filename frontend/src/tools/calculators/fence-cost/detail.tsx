import type { ToolPageDetail } from '@/tools/page-detail';
import { FenceCostGuideArticle } from './FenceCostGuideArticle';
import { FENCE_COST_FAQS, FENCE_COST_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate fence posts, rails, pickets, concrete, and total material cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Fence Cost Calculator',
  tocItems: FENCE_COST_TOC,
  GuideArticle: FenceCostGuideArticle,
  faqs: FENCE_COST_FAQS,
  countryRules: null,
};
