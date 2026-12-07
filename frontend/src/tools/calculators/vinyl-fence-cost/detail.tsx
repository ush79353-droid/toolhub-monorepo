import type { ToolPageDetail } from '@/tools/page-detail';
import { VinylFenceCostGuideArticle } from './VinylFenceCostGuideArticle';
import { VINYL_FENCE_COST_FAQS, VINYL_FENCE_COST_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate prefab vinyl fence material cost from component counts and unit prices.',
  asideAriaLabel: 'Interactive Vinyl Fence Cost Calculator',
  tocItems: VINYL_FENCE_COST_TOC,
  GuideArticle: VinylFenceCostGuideArticle,
  faqs: VINYL_FENCE_COST_FAQS,
  countryRules: null,
};
