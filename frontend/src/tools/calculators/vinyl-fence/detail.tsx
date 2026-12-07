import type { ToolPageDetail } from '@/tools/page-detail';
import { VinylFenceGuideArticle } from './VinylFenceGuideArticle';
import { VINYL_FENCE_FAQS, VINYL_FENCE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate prefab vinyl fence columns, panels, and tie beams. Educational estimate only.',
  asideAriaLabel: 'Interactive Vinyl Fence Calculator',
  tocItems: VINYL_FENCE_TOC,
  GuideArticle: VinylFenceGuideArticle,
  faqs: VINYL_FENCE_FAQS,
  countryRules: null,
};
