import type { ToolPageDetail } from '@/tools/page-detail';
import { DollarsInWordsGuideArticle } from './DollarsInWordsGuideArticle';
import { DOLLARS_IN_WORDS_FAQS, DOLLARS_IN_WORDS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Spell monetary amounts in English with dollars-and-cents wording, check-writing and fractional formats, multi-currency unit names (No FX), and optional South Asian lakh/crore numbering.',
  asideAriaLabel: 'Interactive Dollars in Words Converter',
  tocItems: DOLLARS_IN_WORDS_TOC_ITEMS,
  GuideArticle: DollarsInWordsGuideArticle,
  faqs: DOLLARS_IN_WORDS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

