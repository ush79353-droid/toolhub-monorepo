import type { ToolPageDetail } from '@/tools/page-detail';
import { QsofaScoreGuideArticle } from './QsofaScoreGuideArticle';
import { QSOFA_FAQS, QSOFA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the quick SOFA (qSOFA) bedside infection risk screen (0–3 points).',
  asideAriaLabel: 'Interactive qSOFA Score calculator',
  tocItems: QSOFA_TOC_ITEMS,
  GuideArticle: QsofaScoreGuideArticle,
  faqs: QSOFA_FAQS,
  countryRules: null,
};
