import type { ToolPageDetail } from '@/tools/page-detail';
import { BoldTextGuideArticle } from './BoldTextGuideArticle';
import { BOLD_TEXT_FAQS, BOLD_TEXT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert ordinary text into Unicode bold, italic, script, Fraktur, and decorative styles you can copy and paste.',
  asideAriaLabel: 'Interactive Bold Text Generator',
  tocItems: BOLD_TEXT_TOC_ITEMS,
  GuideArticle: BoldTextGuideArticle,
  faqs: BOLD_TEXT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

