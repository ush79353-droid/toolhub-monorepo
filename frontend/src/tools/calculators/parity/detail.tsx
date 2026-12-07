import type { ToolPageDetail } from '@/tools/page-detail';
import { PARITY_FAQS, PARITY_TOC_ITEMS } from './content';
import { ParityGuideArticle } from './ParityGuideArticle';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Parity is an important mathematical and computational concept. It helps determine whether a number is even or odd and is also used in computer science to detect certain data transmission errors. This calculator supports mathematical even/odd checks and binary 1-bit parity for binary or decimal input.',
  asideAriaLabel: 'Interactive Parity Calculator',
  tocItems: PARITY_TOC_ITEMS,
  GuideArticle: ParityGuideArticle,
  faqs: PARITY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

