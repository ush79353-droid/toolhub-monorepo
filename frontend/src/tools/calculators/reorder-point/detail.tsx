import type { ToolPageDetail } from '@/tools/page-detail';
import { ReorderPointGuideArticle } from './ReorderPointGuideArticle';
import { ROP_FAQS, ROP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find the inventory level that should trigger a replenishment order from basic stock days, safety stock days, lead time, and average daily unit sales—rounded up to whole items.',
  asideAriaLabel: 'Interactive Reorder Point Calculator',
  tocItems: ROP_TOC_ITEMS,
  GuideArticle: ReorderPointGuideArticle,
  faqs: ROP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

