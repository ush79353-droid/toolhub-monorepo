import type { ToolPageDetail } from '@/tools/page-detail';
import { DeskHeightGuideArticle } from './DeskHeightGuideArticle';
import { DESK_HEIGHT_FAQS, DESK_HEIGHT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate sitting and standing desk heights, chair seat ranges, and monitor top positions from your stature or measured elbow/eye heights—with clear assumptions and a sit-stand desk fit check.',
  asideAriaLabel: 'Interactive Desk Height Calculator',
  tocItems: DESK_HEIGHT_TOC_ITEMS,
  GuideArticle: DeskHeightGuideArticle,
  faqs: DESK_HEIGHT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

