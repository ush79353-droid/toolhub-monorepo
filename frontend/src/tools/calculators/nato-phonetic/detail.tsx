import type { ToolPageDetail } from '@/tools/page-detail';
import { NatoPhoneticGuideArticle } from './NatoPhoneticGuideArticle';
import { NATO_PHONETIC_FAQS, NATO_PHONETIC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert English text to NATO phonetic code words and back—letters, digits, and a full A–Z chart.',
  asideAriaLabel: 'Interactive NATO Phonetic Alphabet Translator',
  tocItems: NATO_PHONETIC_TOC_ITEMS,
  GuideArticle: NatoPhoneticGuideArticle,
  faqs: NATO_PHONETIC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

