import type { ToolPageDetail } from '@/tools/page-detail';
import { DogMetacamGuideArticle } from './DogMetacamGuideArticle';
import { DOG_METACAM_FAQS, DOG_METACAM_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational Metacam day-1 and maintenance dosing estimates for dogs.',
  asideAriaLabel: 'Interactive Dog Metacam Calculator',
  tocItems: DOG_METACAM_TOC,
  GuideArticle: DogMetacamGuideArticle,
  faqs: DOG_METACAM_FAQS,
  countryRules: null,
};
