import type { ToolPageDetail } from '@/tools/page-detail';
import { DuditGuideArticle } from './DuditGuideArticle';
import { DUDIT_FAQS, DUDIT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational DUDIT drug-use screening score (0–44) — not a diagnosis.',
  asideAriaLabel: 'Interactive DUDIT Calculator',
  tocItems: DUDIT_TOC_ITEMS,
  GuideArticle: DuditGuideArticle,
  faqs: DUDIT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

