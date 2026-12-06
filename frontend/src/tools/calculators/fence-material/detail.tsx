import type { ToolPageDetail } from '@/tools/page-detail';
import { FenceMaterialGuideArticle } from './FenceMaterialGuideArticle';
import { FENCE_MATERIAL_FAQS, FENCE_MATERIAL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate fence posts, rails, pickets, and concrete footing volume. Educational material estimate only.',
  asideAriaLabel: 'Interactive Fence Material Calculator',
  tocItems: FENCE_MATERIAL_TOC,
  GuideArticle: FenceMaterialGuideArticle,
  faqs: FENCE_MATERIAL_FAQS,
  countryRules: null,
};

