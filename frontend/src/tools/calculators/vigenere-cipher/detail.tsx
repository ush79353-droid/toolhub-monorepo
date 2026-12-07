import type { ToolPageDetail } from '@/tools/page-detail';
import { VigenereGuideArticle } from './VigenereGuideArticle';
import { VIG_FAQS, VIG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Encode and decode messages with the classical Vigenère cipher—repeating alphabetic key, case and punctuation preserved, educational use only.',
  asideAriaLabel: 'Interactive Vigenère Cipher Calculator',
  tocItems: VIG_TOC_ITEMS,
  GuideArticle: VigenereGuideArticle,
  faqs: VIG_FAQS,
  countryRules: null,
};
