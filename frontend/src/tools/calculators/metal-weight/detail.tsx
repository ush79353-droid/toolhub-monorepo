import type { ToolPageDetail } from '@/tools/page-detail';
import { MetalWeightGuideArticle } from './MetalWeightGuideArticle';
import { METAL_WEIGHT_FAQS, METAL_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate metal piece weight from alloy density and common construction shapes.',
  asideAriaLabel: 'Interactive Metal Weight Calculator',
  tocItems: METAL_WEIGHT_TOC,
  GuideArticle: MetalWeightGuideArticle,
  faqs: METAL_WEIGHT_FAQS,
  countryRules: null,
};
