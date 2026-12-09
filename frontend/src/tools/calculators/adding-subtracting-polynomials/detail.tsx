import type { ToolPageDetail } from '@/tools/page-detail';
import { AddingSubtractingPolynomialsGuideArticle } from './AddingSubtractingPolynomialsGuideArticle';
import { ASP_FAQS, ASP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add or subtract two polynomials by combining like terms — degrees 0 through 10 with live simplification.',
  asideAriaLabel: 'Interactive Adding and Subtracting Polynomials Calculator',
  tocItems: ASP_TOC_ITEMS,
  GuideArticle: AddingSubtractingPolynomialsGuideArticle,
  faqs: ASP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
