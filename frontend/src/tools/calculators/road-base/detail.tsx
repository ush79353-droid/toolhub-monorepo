import type { ToolPageDetail } from '@/tools/page-detail';
import { RoadBaseGuideArticle } from './RoadBaseGuideArticle';
import { ROAD_BASE_FAQS, ROAD_BASE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate road-base gravel volume, compressed tonnage, and PKR cost from length, width, and depth.',
  asideAriaLabel: 'Interactive Road Base Calculator',
  tocItems: ROAD_BASE_TOC,
  GuideArticle: RoadBaseGuideArticle,
  faqs: ROAD_BASE_FAQS,
  countryRules: null,
};
