import type { ToolPageDetail } from '@/tools/page-detail';
import { DogWaterIntakeGuideArticle } from './DogWaterIntakeGuideArticle';
import { DOG_WATER_FAQS, DOG_WATER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate daily dog water intake from weight and activity level.',
  asideAriaLabel: 'Interactive Dog Water Intake Calculator',
  tocItems: DOG_WATER_TOC,
  GuideArticle: DogWaterIntakeGuideArticle,
  faqs: DOG_WATER_FAQS,
  countryRules: null,
};
