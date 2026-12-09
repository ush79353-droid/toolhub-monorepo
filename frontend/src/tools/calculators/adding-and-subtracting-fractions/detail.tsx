import type { ToolPageDetail } from '@/tools/page-detail';
import { AddSubFractionsGuideArticle } from './AddSubFractionsGuideArticle';
import { ASF_FAQS, ASF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add or subtract simple and mixed fractions with like or unlike denominators — LCD, simplify, and step-by-step solutions.',
  asideAriaLabel: 'Interactive Adding and Subtracting Fractions Calculator',
  tocItems: ASF_TOC_ITEMS,
  GuideArticle: AddSubFractionsGuideArticle,
  faqs: ASF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
