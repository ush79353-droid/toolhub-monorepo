import type { ToolPageDetail } from '@/tools/page-detail';
import { GlassWeightGuideArticle } from './GlassWeightGuideArticle';
import { GLASS_WEIGHT_FAQS, GLASS_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate glass sheet weight from type, shape, thickness, and quantity. Educational estimate only.',
  asideAriaLabel: 'Interactive Glass Weight Calculator',
  tocItems: GLASS_WEIGHT_TOC,
  GuideArticle: GlassWeightGuideArticle,
  faqs: GLASS_WEIGHT_FAQS,
  countryRules: null,
};
