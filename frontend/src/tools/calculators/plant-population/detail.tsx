import type { ToolPageDetail } from '@/tools/page-detail';
import { PlantPopulationGuideArticle } from './PlantPopulationGuideArticle';
import { PLANT_POPULATION_FAQS, PLANT_POPULATION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate field plant population from spacing, walkways, and stand count.',
  asideAriaLabel: 'Interactive Plant Population Calculator',
  tocItems: PLANT_POPULATION_TOC,
  GuideArticle: PlantPopulationGuideArticle,
  faqs: PLANT_POPULATION_FAQS,
  countryRules: null,
};
