import type { ToolPageDetail } from '@/tools/page-detail';
import { MorseCodeGuideArticle } from './MorseCodeGuideArticle';
import { MORSE_FAQS, MORSE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Translate English to International Morse code and back—letters, numbers, punctuation, live audio, and copyable results.',
  asideAriaLabel: 'Interactive Morse Code Translator',
  tocItems: MORSE_TOC_ITEMS,
  GuideArticle: MorseCodeGuideArticle,
  faqs: MORSE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
