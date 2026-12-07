import type { ToolPageDetail } from '@/tools/page-detail';
import { WoodFenceGuideArticle } from './WoodFenceGuideArticle';
import { WOOD_FENCE_FAQS, WOOD_FENCE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate wood fence posts, rails, and pickets. Educational takeoff only.',
  asideAriaLabel: 'Interactive Wood Fence Calculator',
  tocItems: WOOD_FENCE_TOC,
  GuideArticle: WoodFenceGuideArticle,
  faqs: WOOD_FENCE_FAQS,
  countryRules: null,
};
