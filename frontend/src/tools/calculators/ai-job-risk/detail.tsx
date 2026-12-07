import type { ToolPageDetail } from '@/tools/page-detail';
import { AiJobRiskGuideArticle } from './AiJobRiskGuideArticle';
import { AJR_FAQS, AJR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how AI could affect your selected job responsibilities—with transparent task-level exposure, not a prediction of unemployment.',
  asideAriaLabel: 'Interactive AI Job Risk Calculator',
  tocItems: AJR_TOC_ITEMS,
  GuideArticle: AiJobRiskGuideArticle,
  faqs: AJR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
