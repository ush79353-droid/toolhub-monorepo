import type { ToolPageDetail } from '@/tools/page-detail';
import { HammingCodeGuideArticle } from './HammingCodeGuideArticle';
import { HC_FAQS, HC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Encode binary data with Hamming parity bits, compute syndromes, and correct single-bit errors—with optional SECDED overall parity.',
  asideAriaLabel: 'Interactive Hamming Code Calculator',
  tocItems: HC_TOC_ITEMS,
  GuideArticle: HammingCodeGuideArticle,
  faqs: HC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

