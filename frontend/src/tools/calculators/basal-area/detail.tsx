import type { ToolPageDetail } from '@/tools/page-detail';
import { BasalAreaGuideArticle } from './BasalAreaGuideArticle';
import { BASAL_AREA_FAQS, BASAL_AREA_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate tree basal area from diameter at breast height (DBH) in cm → m².',
  asideAriaLabel: 'Interactive Basal Area Calculator',
  tocItems: BASAL_AREA_TOC,
  GuideArticle: BasalAreaGuideArticle,
  faqs: BASAL_AREA_FAQS,
  countryRules: null,
};
