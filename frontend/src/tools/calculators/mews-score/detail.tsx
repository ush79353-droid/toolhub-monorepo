import type { ToolPageDetail } from '@/tools/page-detail';
import { MewsScoreGuideArticle } from './MewsScoreGuideArticle';
import { MEWS_SCORE_FAQS, MEWS_SCORE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the surgical six-parameter Modified Early Warning Score with urine output.',
  asideAriaLabel: 'Interactive MEWS Score calculator',
  tocItems: MEWS_SCORE_TOC_ITEMS,
  GuideArticle: MewsScoreGuideArticle,
  faqs: MEWS_SCORE_FAQS,
  countryRules: null,
};
