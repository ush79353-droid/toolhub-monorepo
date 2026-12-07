import type { ToolPageDetail } from '@/tools/page-detail';
import { DogBmiGuideArticle } from './DogBmiGuideArticle';
import { DOG_BMI_FAQS, DOG_BMI_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Screen dog body condition with breed BMI ranges from height and weight.',
  asideAriaLabel: 'Interactive Dog BMI Calculator',
  tocItems: DOG_BMI_TOC,
  GuideArticle: DogBmiGuideArticle,
  faqs: DOG_BMI_FAQS,
  countryRules: null,
};
