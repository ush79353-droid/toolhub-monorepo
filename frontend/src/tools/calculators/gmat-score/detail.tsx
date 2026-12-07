import type { ToolPageDetail } from '@/tools/page-detail';
import { GmatScoreGuideArticle } from './GmatScoreGuideArticle';
import { GMAT_SCORE_FAQS, GMAT_SCORE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a GMAT total from Quantitative Reasoning, Verbal Reasoning, and Data Insights on the current 205–805 scale, with section analysis, GMAC concordance percentiles where available, and target planning—explicitly unofficial.',
  asideAriaLabel: 'Interactive GMAT Score Calculator',
  tocItems: GMAT_SCORE_TOC_ITEMS,
  GuideArticle: GmatScoreGuideArticle,
  faqs: GMAT_SCORE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

