import type { ToolPageDetail } from '@/tools/page-detail';
import { SquareMeterGuideArticle } from './SquareMeterGuideArticle';
import { SQUARE_METER_FAQS, SQUARE_METER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate area in square meters for rectangles, circles, polygons, and more.',
  asideAriaLabel: 'Interactive Square Meter Calculator',
  tocItems: SQUARE_METER_TOC,
  GuideArticle: SquareMeterGuideArticle,
  faqs: SQUARE_METER_FAQS,
  countryRules: null,
};
