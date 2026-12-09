import type { ToolPageDetail } from '@/tools/page-detail';
import { RationalZerosGuideArticle } from './RationalZerosGuideArticle';
import { RZ_FAQS, RZ_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find possible and actual rational zeros with the Rational Root Theorem — candidates, verification, synthetic division, and factorization.',
  asideAriaLabel: 'Interactive Rational Zeros Calculator',
  tocItems: RZ_TOC_ITEMS,
  GuideArticle: RationalZerosGuideArticle,
  faqs: RZ_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
