import type { ToolPageDetail } from '@/tools/page-detail';
import { DogPregnancyGuideArticle } from './DogPregnancyGuideArticle';
import { DOG_PREG_FAQS, DOG_PREG_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate dog due date from mating date (or the reverse) using 63 days.',
  asideAriaLabel: 'Interactive Dog Pregnancy Calculator',
  tocItems: DOG_PREG_TOC,
  GuideArticle: DogPregnancyGuideArticle,
  faqs: DOG_PREG_FAQS,
  countryRules: null,
};
