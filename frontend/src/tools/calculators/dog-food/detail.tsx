import type { ToolPageDetail } from '@/tools/page-detail';
import { DogFoodGuideArticle } from './DogFoodGuideArticle';
import { DOG_FOOD_FAQS, DOG_FOOD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate dog daily calories from weight and life stage, with optional cup feeding.',
  asideAriaLabel: 'Interactive Dog Food Calculator',
  tocItems: DOG_FOOD_TOC,
  GuideArticle: DogFoodGuideArticle,
  faqs: DOG_FOOD_FAQS,
  countryRules: null,
};
