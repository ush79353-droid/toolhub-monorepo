import type { ToolPageDetail } from '@/tools/page-detail';
import { PaintGuideArticle } from './PaintGuideArticle';
import { PAINT_FAQS, PAINT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate wall paint volume and cost from room size, doors, windows, coats, and coverage. Educational estimate only.',
  asideAriaLabel: 'Interactive Paint Calculator',
  tocItems: PAINT_TOC,
  GuideArticle: PaintGuideArticle,
  faqs: PAINT_FAQS,
  countryRules: null,
};
