import type { ToolPageDetail } from '@/tools/page-detail';
import { FloorAreaRatioGuideArticle } from './FloorAreaRatioGuideArticle';
import { FLOOR_AREA_RATIO_FAQS, FLOOR_AREA_RATIO_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate carpet, built-up, super built-up, FAR/FSI, OSR, and loading factor. Educational estimate only.',
  asideAriaLabel: 'Interactive Floor Area Ratio Calculator',
  tocItems: FLOOR_AREA_RATIO_TOC,
  GuideArticle: FloorAreaRatioGuideArticle,
  faqs: FLOOR_AREA_RATIO_FAQS,
  countryRules: null,
};
