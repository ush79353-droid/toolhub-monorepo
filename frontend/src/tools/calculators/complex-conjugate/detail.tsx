import type { ToolPageDetail } from '@/tools/page-detail';
import { ComplexConjugateGuideArticle } from './ComplexConjugateGuideArticle';
import { CC_FAQS, CC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Flip the imaginary sign of a + bi to get its conjugate — with plane reflection and classic conjugate identities.',
  asideAriaLabel: 'Interactive Complex Conjugate Calculator',
  tocItems: CC_TOC_ITEMS,
  GuideArticle: ComplexConjugateGuideArticle,
  faqs: CC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
