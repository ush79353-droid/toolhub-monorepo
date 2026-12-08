import type { ToolPageDetail } from '@/tools/page-detail';
import { WaterDemandGuideArticle } from './WaterDemandGuideArticle';
import { WATER_DEMAND_FAQS, WATER_DEMAND_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate average, maximum-day, and peak water demand from population and per-capita use.',
  asideAriaLabel: 'Interactive Water Demand Calculator',
  tocItems: WATER_DEMAND_TOC,
  GuideArticle: WaterDemandGuideArticle,
  faqs: WATER_DEMAND_FAQS,
  countryRules: null,
};
