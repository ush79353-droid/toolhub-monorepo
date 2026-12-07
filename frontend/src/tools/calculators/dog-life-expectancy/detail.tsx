import type { ToolPageDetail } from '@/tools/page-detail';
import { DogLifeExpectancyGuideArticle } from './DogLifeExpectancyGuideArticle';
import { DOG_LIFE_FAQS, DOG_LIFE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a breed-average dog life expectancy range in years.',
  asideAriaLabel: 'Interactive Dog Life Expectancy Calculator',
  tocItems: DOG_LIFE_TOC,
  GuideArticle: DogLifeExpectancyGuideArticle,
  faqs: DOG_LIFE_FAQS,
  countryRules: null,
};
