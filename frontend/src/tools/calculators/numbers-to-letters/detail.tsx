import type { ToolPageDetail } from '@/tools/page-detail';
import { NumbersToLettersGuideArticle } from './NumbersToLettersGuideArticle';
import { NTL_FAQS, NTL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert number sequences into letters and text with A1Z26, A0Z25, reverse alphabet, ASCII, hex, binary, T9, or periodic element symbols.',
  asideAriaLabel: 'Interactive Numbers to Letters Converter',
  tocItems: NTL_TOC_ITEMS,
  GuideArticle: NumbersToLettersGuideArticle,
  faqs: NTL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

