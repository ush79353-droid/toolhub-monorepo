import type { ToolPageDetail } from '@/tools/page-detail';
import { AiWaterFootprintGuideArticle } from './AiWaterFootprintGuideArticle';
import { AI_WATER_FOOTPRINT_FAQS, AI_WATER_FOOTPRINT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate AI prompt water and energy use from published Omni model factors.',
  asideAriaLabel: 'Interactive AI Water Footprint Calculator',
  tocItems: AI_WATER_FOOTPRINT_TOC,
  GuideArticle: AiWaterFootprintGuideArticle,
  faqs: AI_WATER_FOOTPRINT_FAQS,
  countryRules: null,
};
