import type { ToolPageDetail } from '@/tools/page-detail';
import { PlateWeightGuideArticle } from './PlateWeightGuideArticle';
import { PLATE_WEIGHT_FAQS, PLATE_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate rectangular or circular plate weight from material density and size.',
  asideAriaLabel: 'Interactive Plate Weight Calculator',
  tocItems: PLATE_WEIGHT_TOC,
  GuideArticle: PlateWeightGuideArticle,
  faqs: PLATE_WEIGHT_FAQS,
  countryRules: null,
};
