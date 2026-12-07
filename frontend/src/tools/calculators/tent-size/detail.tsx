import type { ToolPageDetail } from '@/tools/page-detail';
import { TentSizeGuideArticle } from './TentSizeGuideArticle';
import { TENT_FAQS, TENT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate event tent floor area from guests, seating style, bars, buffets, and extras—then compare example tent dimensions.',
  asideAriaLabel: 'Interactive Tent Size Calculator',
  tocItems: TENT_TOC_ITEMS,
  GuideArticle: TentSizeGuideArticle,
  faqs: TENT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

