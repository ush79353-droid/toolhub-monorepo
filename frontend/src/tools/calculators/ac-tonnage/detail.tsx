import type { ToolPageDetail } from '@/tools/page-detail';
import { AcTonnageGuideArticle } from './AcTonnageGuideArticle';
import { AC_TONNAGE_FAQS, AC_TONNAGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate AC tonnage (TR) with a quick ENERGY STAR–based room load or a simplified Manual J volume worksheet. Educational planning aid only.',
  asideAriaLabel: 'Interactive AC Tonnage Calculator',
  tocItems: AC_TONNAGE_TOC,
  GuideArticle: AcTonnageGuideArticle,
  faqs: AC_TONNAGE_FAQS,
  countryRules: null,
};
