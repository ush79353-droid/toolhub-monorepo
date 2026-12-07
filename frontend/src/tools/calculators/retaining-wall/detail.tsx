import type { ToolPageDetail } from '@/tools/page-detail';
import { RetainingWallGuideArticle } from './RetainingWallGuideArticle';
import { RETAINING_WALL_FAQS, RETAINING_WALL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate retaining wall blocks, optional caps, gravel backfill, and PKR cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Retaining Wall Calculator',
  tocItems: RETAINING_WALL_TOC,
  GuideArticle: RetainingWallGuideArticle,
  faqs: RETAINING_WALL_FAQS,
  countryRules: null,
};
