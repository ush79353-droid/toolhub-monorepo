import type { ToolPageDetail } from '@/tools/page-detail';
import { T9ToTextGuideArticle } from './T9ToTextGuideArticle';
import { T9_FAQS, T9_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert classic phone keypad T9 sequences into words—and text back into digits—with predictive suggestions, multi-tap commas, and an interactive 3×3 keypad.',
  asideAriaLabel: 'Interactive T9 to Text Converter',
  tocItems: T9_TOC_ITEMS,
  GuideArticle: T9ToTextGuideArticle,
  faqs: T9_FAQS,
  countryRules: null,
};
