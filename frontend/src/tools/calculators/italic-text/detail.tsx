import type { ToolPageDetail } from '@/tools/page-detail';
import { ItalicTextGuideArticle } from './ItalicTextGuideArticle';
import { ITALIC_TEXT_FAQS, ITALIC_TEXT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert ordinary text into copyable Unicode italic, bold italic, and script styles—live in your browser.',
  asideAriaLabel: 'Interactive Italic Text Generator',
  tocItems: ITALIC_TEXT_TOC_ITEMS,
  GuideArticle: ItalicTextGuideArticle,
  faqs: ITALIC_TEXT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

