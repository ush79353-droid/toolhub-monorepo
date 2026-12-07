import type { ToolPageDetail } from '@/tools/page-detail';
import { ApgarScoreGuideArticle } from './ApgarScoreGuideArticle';
import { APGAR_FAQS, APGAR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational newborn APGAR score from five clinical observations — not a diagnosis or resuscitation protocol.',
  asideAriaLabel: 'Interactive APGAR Score Calculator',
  tocItems: APGAR_TOC_ITEMS,
  GuideArticle: ApgarScoreGuideArticle,
  faqs: APGAR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

