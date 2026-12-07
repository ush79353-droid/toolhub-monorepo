import type { ToolPageDetail } from '@/tools/page-detail';
import { HexToTextGuideArticle } from './HexToTextGuideArticle';
import { HTT_FAQS, HTT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert hexadecimal bytes into readable text with UTF-8, ASCII, Latin-1, UTF-16, or Windows-1252—validated locally in the browser.',
  asideAriaLabel: 'Interactive Hex-to-Text Converter',
  tocItems: HTT_TOC_ITEMS,
  GuideArticle: HexToTextGuideArticle,
  faqs: HTT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

