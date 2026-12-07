import type { ToolPageDetail } from '@/tools/page-detail';
import { SizeToWeightGuideArticle } from './SizeToWeightGuideArticle';
import { SIZE_TO_WEIGHT_FAQS, SIZE_TO_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert rectangular cuboid dimensions and density into volume and mass.',
  asideAriaLabel: 'Interactive Size To Weight Rectangular Cuboid Calculator',
  tocItems: SIZE_TO_WEIGHT_TOC,
  GuideArticle: SizeToWeightGuideArticle,
  faqs: SIZE_TO_WEIGHT_FAQS,
  countryRules: null,
};
