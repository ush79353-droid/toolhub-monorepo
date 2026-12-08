import type { ToolPageDetail } from '@/tools/page-detail';
import { LigationGuideArticle } from './LigationGuideArticle';
import { LIGATION_FAQS, LIGATION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate insert DNA mass for ligation from lengths and molar ratio.',
  asideAriaLabel: 'Interactive Ligation Calculator',
  tocItems: LIGATION_TOC,
  GuideArticle: LigationGuideArticle,
  faqs: LIGATION_FAQS,
  countryRules: null,
};
