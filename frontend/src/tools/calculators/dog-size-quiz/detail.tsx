import type { ToolPageDetail } from '@/tools/page-detail';
import { DogSizeQuizGuideArticle } from './DogSizeQuizGuideArticle';
import { DOG_SIZE_QUIZ_FAQS, DOG_SIZE_QUIZ_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Quiz: how well do you know your dog’s growth and safety?',
  asideAriaLabel: 'Interactive Dog Size Quiz Calculator',
  tocItems: DOG_SIZE_QUIZ_TOC,
  GuideArticle: DogSizeQuizGuideArticle,
  faqs: DOG_SIZE_QUIZ_FAQS,
  countryRules: null,
};
