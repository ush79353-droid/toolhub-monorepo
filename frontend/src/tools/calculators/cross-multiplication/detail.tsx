import type { ToolPageDetail } from '@/tools/page-detail';
import { CrossMultiplicationGuideArticle } from './CrossMultiplicationGuideArticle';
import { XM_FAQS, XM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve proportions A/B = C/D by cross multiplication — find a missing term, compare fractions, or check equivalence.',
  asideAriaLabel: 'Interactive Cross Multiplication Calculator',
  tocItems: XM_TOC_ITEMS,
  GuideArticle: CrossMultiplicationGuideArticle,
  faqs: XM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
