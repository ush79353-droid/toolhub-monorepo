import type { ToolPageDetail } from '@/tools/page-detail';
import { DogSizeGuideArticle } from './DogSizeGuideArticle';
import { DOG_SIZE_FAQS, DOG_SIZE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate adult dog weight from puppy age and current weight.',
  asideAriaLabel: 'Interactive Dog Size Calculator',
  tocItems: DOG_SIZE_TOC,
  GuideArticle: DogSizeGuideArticle,
  faqs: DOG_SIZE_FAQS,
  countryRules: null,
};
