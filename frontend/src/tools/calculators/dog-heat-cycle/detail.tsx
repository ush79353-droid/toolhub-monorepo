import type { ToolPageDetail } from '@/tools/page-detail';
import { DogHeatCycleGuideArticle } from './DogHeatCycleGuideArticle';
import { DOG_HEAT_FAQS, DOG_HEAT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate dog heat window and next cycle dates from the first day of heat.',
  asideAriaLabel: 'Interactive Dog Heat Cycle Calculator',
  tocItems: DOG_HEAT_TOC,
  GuideArticle: DogHeatCycleGuideArticle,
  faqs: DOG_HEAT_FAQS,
  countryRules: null,
};
