import type { ToolPageDetail } from '@/tools/page-detail';
import { SteelWeightGuideArticle } from './SteelWeightGuideArticle';
import { STEEL_WEIGHT_FAQS, STEEL_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate steel bar, tube, and plate weight from alloy density and dimensions.',
  asideAriaLabel: 'Interactive Steel Weight Calculator',
  tocItems: STEEL_WEIGHT_TOC,
  GuideArticle: SteelWeightGuideArticle,
  faqs: STEEL_WEIGHT_FAQS,
  countryRules: null,
};
