import type { ToolPageDetail } from '@/tools/page-detail';
import { LettersToNumbersGuideArticle } from './LettersToNumbersGuideArticle';
import { LTN_FAQS, LTN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert letters and text into A1Z26, zero-based, reversed alphabet, ASCII, hex, binary, or T9 keypad numbers—and reverse when possible.',
  asideAriaLabel: 'Interactive Letters to Numbers Converter',
  tocItems: LTN_TOC_ITEMS,
  GuideArticle: LettersToNumbersGuideArticle,
  faqs: LTN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

