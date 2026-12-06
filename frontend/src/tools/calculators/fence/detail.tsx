import type { ToolPageDetail } from '@/tools/page-detail';
import { FenceGuideArticle } from './FenceGuideArticle';
import { FENCE_FAQS, FENCE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate fence posts, rails, and pickets from length, spacing, height, and picket size. Educational estimate only.',
  asideAriaLabel: 'Interactive Fence Calculator',
  tocItems: FENCE_TOC,
  GuideArticle: FenceGuideArticle,
  faqs: FENCE_FAQS,
  countryRules: null,
};
