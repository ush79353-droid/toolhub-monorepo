import type { ToolPageDetail } from '@/tools/page-detail';
import { MetalRoofCostGuideArticle } from './MetalRoofCostGuideArticle';
import { METAL_ROOF_COST_FAQS, METAL_ROOF_COST_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate metal roof panel counts and PKR material cost from roof or footprint size.',
  asideAriaLabel: 'Interactive Metal Roof Cost Calculator',
  tocItems: METAL_ROOF_COST_TOC,
  GuideArticle: MetalRoofCostGuideArticle,
  faqs: METAL_ROOF_COST_FAQS,
  countryRules: null,
};
