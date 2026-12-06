import type { ToolPageDetail } from '@/tools/page-detail';
import { FencePostDepthGuideArticle } from './FencePostDepthGuideArticle';
import { FENCE_POST_DEPTH_FAQS, FENCE_POST_DEPTH_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate fence post burial depth and total post length from fence height. Educational estimate only.',
  asideAriaLabel: 'Interactive Fence Post Depth Calculator',
  tocItems: FENCE_POST_DEPTH_TOC,
  GuideArticle: FencePostDepthGuideArticle,
  faqs: FENCE_POST_DEPTH_FAQS,
  countryRules: null,
};
