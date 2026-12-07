import type { ToolPageDetail } from '@/tools/page-detail';
import { ReverseTextGuideArticle } from './ReverseTextGuideArticle';
import { REVERSE_TEXT_FAQS, REVERSE_TEXT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Reverse text, change word order, flip characters, and create backward text instantly with our free online text reversal tool.',
  asideAriaLabel: 'Interactive Reverse Text Generator',
  tocItems: REVERSE_TEXT_TOC_ITEMS,
  GuideArticle: ReverseTextGuideArticle,
  faqs: REVERSE_TEXT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

