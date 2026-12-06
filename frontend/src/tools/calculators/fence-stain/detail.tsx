import type { ToolPageDetail } from '@/tools/page-detail';
import { FenceStainGuideArticle } from './FenceStainGuideArticle';
import { FENCE_STAIN_FAQS, FENCE_STAIN_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate fence stain volume from type, size, sides, finish, and coverage. Educational estimate only.',
  asideAriaLabel: 'Interactive Fence Stain Calculator',
  tocItems: FENCE_STAIN_TOC,
  GuideArticle: FenceStainGuideArticle,
  faqs: FENCE_STAIN_FAQS,
  countryRules: null,
};
