import type { ToolPageDetail } from '@/tools/page-detail';
import { SentenceCaseGuideArticle } from './SentenceCaseGuideArticle';
import { SC_FAQS, SC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert text to sentence case instantly—capitalize the first letter of your text, or every sentence, with live preview, copy, and share.',
  asideAriaLabel: 'Interactive Sentence Case Converter',
  tocItems: SC_TOC_ITEMS,
  GuideArticle: SentenceCaseGuideArticle,
  faqs: SC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

