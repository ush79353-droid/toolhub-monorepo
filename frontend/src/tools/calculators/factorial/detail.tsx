import type { ToolPageDetail } from '@/tools/page-detail';
import { FactorialGuideArticle } from './FactorialGuideArticle';
import { FACT_FAQS, FACT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute n! exactly with BigInt — expansion, steps, and the 0! = 1 convention.',
  asideAriaLabel: 'Interactive Factorial Calculator',
  tocItems: FACT_TOC_ITEMS,
  GuideArticle: FactorialGuideArticle,
  faqs: FACT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
