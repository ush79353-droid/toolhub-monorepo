import type { ToolPageDetail } from '@/tools/page-detail';
import { DiyShedCostGuideArticle } from './DiyShedCostGuideArticle';
import { DIY_SHED_COST_FAQS, DIY_SHED_COST_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate DIY shed floor, wall, and roof areas plus material cost for flat, slanted, or gable roofs. Educational estimate only.',
  asideAriaLabel: 'Interactive DIY Shed Cost Calculator',
  tocItems: DIY_SHED_COST_TOC,
  GuideArticle: DiyShedCostGuideArticle,
  faqs: DIY_SHED_COST_FAQS,
  countryRules: null,
};
