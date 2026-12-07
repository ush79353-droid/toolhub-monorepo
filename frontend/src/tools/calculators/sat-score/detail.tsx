import type { ToolPageDetail } from '@/tools/page-detail';
import { SatScoreGuideArticle } from './SatScoreGuideArticle';
import { SAT_SCORE_FAQS, SAT_SCORE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate your Digital SAT performance using Reading and Writing and Math module results, or enter official section scores to calculate your exact SAT total.',
  asideAriaLabel: 'Interactive SAT Score Calculator',
  tocItems: SAT_SCORE_TOC_ITEMS,
  GuideArticle: SatScoreGuideArticle,
  faqs: SAT_SCORE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

