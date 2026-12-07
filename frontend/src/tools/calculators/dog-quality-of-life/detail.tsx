import type { ToolPageDetail } from '@/tools/page-detail';
import { DogQualityOfLifeGuideArticle } from './DogQualityOfLifeGuideArticle';
import { DOG_QOL_FAQS, DOG_QOL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Screen dog quality-of-life factors with a simple six-domain score.',
  asideAriaLabel: 'Interactive Dog Quality of Life Calculator',
  tocItems: DOG_QOL_TOC,
  GuideArticle: DogQualityOfLifeGuideArticle,
  faqs: DOG_QOL_FAQS,
  countryRules: null,
};
