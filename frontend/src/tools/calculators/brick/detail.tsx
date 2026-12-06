import type { ToolPageDetail } from '@/tools/page-detail';
import { BrickGuideArticle } from './BrickGuideArticle';
import { BRICK_FAQS, BRICK_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate bricks for a single or double wall with mortar joints and wastage. Educational masonry takeoff.',
  asideAriaLabel: 'Interactive Brick Calculator',
  tocItems: BRICK_TOC,
  GuideArticle: BrickGuideArticle,
  faqs: BRICK_FAQS,
  countryRules: null,
};
