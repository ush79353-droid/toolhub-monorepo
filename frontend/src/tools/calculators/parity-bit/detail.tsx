import type { ToolPageDetail } from '@/tools/page-detail';
import { ParityBitGuideArticle } from './ParityBitGuideArticle';
import { PB_FAQS, PB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Generate even or odd parity bits for binary data, build the protected message, and verify received strings for parity errors.',
  asideAriaLabel: 'Interactive Parity Bit Calculator',
  tocItems: PB_TOC_ITEMS,
  GuideArticle: ParityBitGuideArticle,
  faqs: PB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

