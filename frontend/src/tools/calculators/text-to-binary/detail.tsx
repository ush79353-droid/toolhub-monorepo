import type { ToolPageDetail } from '@/tools/page-detail';
import { TextToBinaryGuideArticle } from './TextToBinaryGuideArticle';
import { T2B_FAQS, T2B_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert any text to binary with UTF-8, UTF-16 (LE/BE), or Windows-1252 — live 8-bit groups, separators, and Unicode-aware counts.',
  asideAriaLabel: 'Interactive Text to Binary Converter',
  tocItems: T2B_TOC_ITEMS,
  GuideArticle: TextToBinaryGuideArticle,
  faqs: T2B_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
