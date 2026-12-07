import type { ToolPageDetail } from '@/tools/page-detail';
import { DogCalorieGuideArticle } from './DogCalorieGuideArticle';
import { DOG_CALORIE_FAQS, DOG_CALORIE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate dog daily calories from weight and activity, with optional food grams.',
  asideAriaLabel: 'Interactive Dog Calorie Calculator',
  tocItems: DOG_CALORIE_TOC,
  GuideArticle: DogCalorieGuideArticle,
  faqs: DOG_CALORIE_FAQS,
  countryRules: null,
};
