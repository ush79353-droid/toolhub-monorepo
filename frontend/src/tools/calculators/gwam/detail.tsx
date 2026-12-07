import type { ToolPageDetail } from '@/tools/page-detail';
import { GwamGuideArticle } from './GwamGuideArticle';
import { GWAM_FAQS, GWAM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate gross words per minute (GWAM) from words typed and typing time, with optional Net WPM, word-level accuracy, target planning, and session comparisons.',
  asideAriaLabel: 'Interactive GWAM Calculator',
  tocItems: GWAM_TOC_ITEMS,
  GuideArticle: GwamGuideArticle,
  faqs: GWAM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

