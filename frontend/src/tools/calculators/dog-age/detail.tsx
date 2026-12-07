import type { ToolPageDetail } from '@/tools/page-detail';
import { DogAgeGuideArticle } from './DogAgeGuideArticle';
import { DOG_AGE_FAQS, DOG_AGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert dog years to human years with Labrador research or size charts.',
  asideAriaLabel: 'Interactive Dog Age Calculator',
  tocItems: DOG_AGE_TOC,
  GuideArticle: DogAgeGuideArticle,
  faqs: DOG_AGE_FAQS,
  countryRules: null,
};
