import type { ToolPageDetail } from '@/tools/page-detail';
import { ConsecutiveIntegersGuideArticle } from './ConsecutiveIntegersGuideArticle';
import { CI_FAQS, CI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Generate consecutive, even, or odd integer sequences — compute sums and averages, or solve a sequence from its sum.',
  asideAriaLabel: 'Interactive Consecutive Integers Calculator',
  tocItems: CI_TOC_ITEMS,
  GuideArticle: ConsecutiveIntegersGuideArticle,
  faqs: CI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
