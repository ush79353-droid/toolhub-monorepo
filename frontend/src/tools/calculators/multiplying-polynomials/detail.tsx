import type { ToolPageDetail } from '@/tools/page-detail';
import { MultiplyingPolynomialsGuideArticle } from './MultiplyingPolynomialsGuideArticle';
import { MP_FAQS, MP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Multiply two polynomials of degrees 0–10 — expand every term, combine like powers, and read a live step-by-step solution.',
  asideAriaLabel: 'Interactive Multiplying Polynomials Calculator',
  tocItems: MP_TOC_ITEMS,
  GuideArticle: MultiplyingPolynomialsGuideArticle,
  faqs: MP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
