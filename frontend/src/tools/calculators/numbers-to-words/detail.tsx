import type { ToolPageDetail } from '@/tools/page-detail';
import { NumbersToWordsGuideArticle } from './NumbersToWordsGuideArticle';
import {
  NUMBERS_TO_WORDS_FAQS,
  NUMBERS_TO_WORDS_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert numbers into English words instantly. Write integers, decimals, and monetary amounts in words or check-writing format.',
  asideAriaLabel: 'Interactive Numbers to Words Converter',
  tocItems: NUMBERS_TO_WORDS_TOC_ITEMS,
  GuideArticle: NumbersToWordsGuideArticle,
  faqs: NUMBERS_TO_WORDS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

