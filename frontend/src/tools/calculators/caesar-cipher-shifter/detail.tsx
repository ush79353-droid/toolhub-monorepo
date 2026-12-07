import type { ToolPageDetail } from '@/tools/page-detail';
import { CaesarCipherGuideArticle } from './CaesarCipherGuideArticle';
import { CCS_FAQS, CCS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Encode and decode messages with the classical Caesar cipher—shift letters by a secret order value, explore the cipher wheel, and keep spaces and punctuation intact.',
  asideAriaLabel: 'Interactive Caesar Cipher Shifter',
  tocItems: CCS_TOC_ITEMS,
  GuideArticle: CaesarCipherGuideArticle,
  faqs: CCS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

