import type { ToolPageDetail } from '@/tools/page-detail';
import { StairGuideArticle } from './StairGuideArticle';
import { STAIR_FAQS, STAIR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate stair rise, run, riser/tread counts, stringer length, and angle—with optional comprehensive headroom and mount options.',
  asideAriaLabel: 'Interactive Stair Calculator',
  tocItems: STAIR_TOC_ITEMS,
  GuideArticle: StairGuideArticle,
  faqs: STAIR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
