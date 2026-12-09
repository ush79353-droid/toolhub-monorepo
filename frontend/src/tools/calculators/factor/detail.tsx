import type { ToolPageDetail } from '@/tools/page-detail';
import { FactorGuideArticle } from './FactorGuideArticle';
import { FAC_FAQS, FAC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'List all positive factors of an integer, see factor pairs, and get the prime factorization.',
  asideAriaLabel: 'Interactive Factor Calculator',
  tocItems: FAC_TOC_ITEMS,
  GuideArticle: FactorGuideArticle,
  faqs: FAC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
