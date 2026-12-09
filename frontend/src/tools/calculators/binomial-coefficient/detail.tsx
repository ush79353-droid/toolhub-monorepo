import type { ToolPageDetail } from '@/tools/page-detail';
import { BinomialCoefficientGuideArticle } from './BinomialCoefficientGuideArticle';
import { BC_FAQS, BC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute n choose k exactly — combinations without regard to order, with BigInt precision.',
  asideAriaLabel: 'Interactive Binomial Coefficient Calculator',
  tocItems: BC_TOC_ITEMS,
  GuideArticle: BinomialCoefficientGuideArticle,
  faqs: BC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
