import type { ToolPageDetail } from '@/tools/page-detail';
import { PigLatinGuideArticle } from './PigLatinGuideArticle';
import { PIG_LATIN_FAQS, PIG_LATIN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Translate English words and sentences into Pig Latin instantly—with cluster rules, punctuation support, and copy tools.',
  asideAriaLabel: 'Interactive Pig Latin Translator',
  tocItems: PIG_LATIN_TOC_ITEMS,
  GuideArticle: PigLatinGuideArticle,
  faqs: PIG_LATIN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

