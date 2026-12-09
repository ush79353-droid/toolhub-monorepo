import type { ToolPageDetail } from '@/tools/page-detail';
import { AssociativePropertyGuideArticle } from './AssociativePropertyGuideArticle';
import { AP_FAQS, AP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Verify (a∘b)∘c = a∘(b∘c) for addition and multiplication with independent LHS/RHS calculations and steps.',
  asideAriaLabel: 'Interactive Associative Property Calculator',
  tocItems: AP_TOC_ITEMS,
  GuideArticle: AssociativePropertyGuideArticle,
  faqs: AP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
