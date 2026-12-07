import type { ToolPageDetail } from '@/tools/page-detail';
import { AsciiGuideArticle } from './AsciiGuideArticle';
import { ASCII_FAQS, ASCII_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert text to ASCII codes (decimal, binary, octal, hex) or decode ASCII values back to text—standard 0–127 with optional extended bytes.',
  asideAriaLabel: 'Interactive ASCII Converter',
  tocItems: ASCII_TOC_ITEMS,
  GuideArticle: AsciiGuideArticle,
  faqs: ASCII_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

