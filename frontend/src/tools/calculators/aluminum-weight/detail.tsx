import type { ToolPageDetail } from '@/tools/page-detail';
import { AluminumWeightGuideArticle } from './AluminumWeightGuideArticle';
import { ALUMINUM_WEIGHT_FAQS, ALUMINUM_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate aluminum piece weight from alloy density and shape volume. Educational metal-weight worksheet.',
  asideAriaLabel: 'Interactive Aluminum Weight Calculator',
  tocItems: ALUMINUM_WEIGHT_TOC,
  GuideArticle: AluminumWeightGuideArticle,
  faqs: ALUMINUM_WEIGHT_FAQS,
  countryRules: null,
};
