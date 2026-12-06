import type { ToolPageDetail } from '@/tools/page-detail';
import { LumberWeightGuideArticle } from './LumberWeightGuideArticle';
import { LUMBER_WEIGHT_FAQS, LUMBER_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate beam and plank weight from wood species density and size.',
  asideAriaLabel: 'Interactive Lumber Weight Calculator',
  tocItems: LUMBER_WEIGHT_TOC,
  GuideArticle: LumberWeightGuideArticle,
  faqs: LUMBER_WEIGHT_FAQS,
  countryRules: null,
};
