import type { ToolPageDetail } from '@/tools/page-detail';
import { HammockHangGuideArticle } from './HammockHangGuideArticle';
import { HAMMOCK_HANG_FAQS, HAMMOCK_HANG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate hammock anchor height, suspension length, hang angle effects, ground clearance, and idealized static tension.',
  asideAriaLabel: 'Interactive Hammock Hang Calculator',
  tocItems: HAMMOCK_HANG_TOC_ITEMS,
  GuideArticle: HammockHangGuideArticle,
  faqs: HAMMOCK_HANG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

