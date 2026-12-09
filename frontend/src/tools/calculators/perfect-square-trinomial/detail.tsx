import type { ToolPageDetail } from '@/tools/page-detail';
import { PerfectSquareTrinomialGuideArticle } from './PerfectSquareTrinomialGuideArticle';
import { PST_FAQS, PST_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Check whether ax² + bx + c is a perfect square trinomial — discriminant test, middle-term check, and binomial factorization.',
  asideAriaLabel: 'Interactive Perfect Square Trinomial Calculator',
  tocItems: PST_TOC_ITEMS,
  GuideArticle: PerfectSquareTrinomialGuideArticle,
  faqs: PST_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
