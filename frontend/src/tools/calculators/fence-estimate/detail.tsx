import type { ToolPageDetail } from '@/tools/page-detail';
import { FenceEstimateGuideArticle } from './FenceEstimateGuideArticle';
import { FENCE_ESTIMATE_FAQS, FENCE_ESTIMATE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate fence posts, rails, pickets, and concrete footing volume. Educational material estimate only.',
  asideAriaLabel: 'Interactive Fence Estimate Calculator',
  tocItems: FENCE_ESTIMATE_TOC,
  GuideArticle: FenceEstimateGuideArticle,
  faqs: FENCE_ESTIMATE_FAQS,
  countryRules: null,
};
