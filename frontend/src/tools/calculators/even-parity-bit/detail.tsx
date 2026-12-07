import type { ToolPageDetail } from '@/tools/page-detail';
import { EvenParityBitGuideArticle } from './EvenParityBitGuideArticle';
import { EVEN_PARITY_BIT_FAQS, EVEN_PARITY_BIT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Generate or verify an even parity bit for a binary message with our free Even Parity Bit Calculator.',
  asideAriaLabel: 'Interactive Even Parity Bit Calculator',
  tocItems: EVEN_PARITY_BIT_TOC_ITEMS,
  GuideArticle: EvenParityBitGuideArticle,
  faqs: EVEN_PARITY_BIT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

