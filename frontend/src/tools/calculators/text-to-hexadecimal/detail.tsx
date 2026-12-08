import type { ToolPageDetail } from '@/tools/page-detail';
import { TextToHexGuideArticle } from './TextToHexGuideArticle';
import { T2H_FAQS, T2H_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert any text to hexadecimal with UTF-8, UTF-16 (LE/BE), or Windows-1252 — live encoding, separators, and Unicode-aware counts.',
  asideAriaLabel: 'Interactive Text-to-Hexadecimal Converter',
  tocItems: T2H_TOC_ITEMS,
  GuideArticle: TextToHexGuideArticle,
  faqs: T2H_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
