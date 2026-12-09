import type { ToolPageDetail } from '@/tools/page-detail';
import { DivisibilityTestGuideArticle } from './DivisibilityTestGuideArticle';
import { DT_FAQS, DT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Test whether an integer is divisible by one or many divisors — with digit rules, exact modulo, and step-by-step explanations.',
  asideAriaLabel: 'Interactive Divisibility Test Calculator',
  tocItems: DT_TOC_ITEMS,
  GuideArticle: DivisibilityTestGuideArticle,
  faqs: DT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
