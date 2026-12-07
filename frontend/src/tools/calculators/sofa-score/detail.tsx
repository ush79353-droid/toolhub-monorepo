import type { ToolPageDetail } from '@/tools/page-detail';
import { SofaScoreGuideArticle } from './SofaScoreGuideArticle';
import { SOFA_FAQS, SOFA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score original SOFA organ dysfunction across six domains (total 0–24).',
  asideAriaLabel: 'Interactive SOFA Score calculator',
  tocItems: SOFA_TOC_ITEMS,
  GuideArticle: SofaScoreGuideArticle,
  faqs: SOFA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

