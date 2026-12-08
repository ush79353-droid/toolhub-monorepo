import type { ToolPageDetail } from '@/tools/page-detail';
import { ActScoreGuideArticle } from './ActScoreGuideArticle';
import { ACT_FAQS, ACT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert classic ACT raw section scores to estimated scaled scores and a 1–36 composite — for practice planning, not an official score report.',
  asideAriaLabel: 'Interactive ACT Score Calculator',
  tocItems: ACT_TOC_ITEMS,
  GuideArticle: ActScoreGuideArticle,
  faqs: ACT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
