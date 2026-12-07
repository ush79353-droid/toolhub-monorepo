import type { ToolPageDetail } from '@/tools/page-detail';
import { BinaryToTextGuideArticle } from './BinaryToTextGuideArticle';
import { BTT_FAQS, BTT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert 8-bit binary bytes into readable text with UTF-8, ASCII, ISO-8859-1, or Windows-1252—validated locally in the browser.',
  asideAriaLabel: 'Interactive Binary to Text Converter',
  tocItems: BTT_TOC_ITEMS,
  GuideArticle: BinaryToTextGuideArticle,
  faqs: BTT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

