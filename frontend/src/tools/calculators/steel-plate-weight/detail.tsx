import type { ToolPageDetail } from '@/tools/page-detail';
import { SteelPlateWeightGuideArticle } from './SteelPlateWeightGuideArticle';
import { STEEL_PLATE_WEIGHT_FAQS, STEEL_PLATE_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate steel plate weight from alloy density, shape, thickness, and quantity.',
  asideAriaLabel: 'Interactive Steel Plate Weight Calculator',
  tocItems: STEEL_PLATE_WEIGHT_TOC,
  GuideArticle: SteelPlateWeightGuideArticle,
  faqs: STEEL_PLATE_WEIGHT_FAQS,
  countryRules: null,
};
