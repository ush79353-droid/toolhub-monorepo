import type { ToolPageDetail } from '@/tools/page-detail';
import { RawDogFoodGuideArticle } from './RawDogFoodGuideArticle';
import { RAW_DOG_FOOD_FAQS, RAW_DOG_FOOD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate daily raw dog food mass and BARF-style component amounts.',
  asideAriaLabel: 'Interactive Raw Dog Food Calculator',
  tocItems: RAW_DOG_FOOD_TOC,
  GuideArticle: RawDogFoodGuideArticle,
  faqs: RAW_DOG_FOOD_FAQS,
  countryRules: null,
};
