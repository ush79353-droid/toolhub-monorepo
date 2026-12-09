import type { ToolPageDetail } from '@/tools/page-detail';
import { PolynomialDivisionGuideArticle } from './PolynomialDivisionGuideArticle';
import { PD_FAQS, PD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Divide P(x) by D(x) with long or synthetic division — quotient, remainder, steps, and P = D·Q + R verification.',
  asideAriaLabel: 'Interactive Polynomial Division Calculator',
  tocItems: PD_TOC_ITEMS,
  GuideArticle: PolynomialDivisionGuideArticle,
  faqs: PD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
