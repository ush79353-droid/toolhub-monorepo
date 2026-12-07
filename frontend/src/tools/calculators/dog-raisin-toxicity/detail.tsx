import type { ToolPageDetail } from '@/tools/page-detail';
import { DogRaisinToxicityGuideArticle } from './DogRaisinToxicityGuideArticle';
import { DOG_RAISIN_FAQS, DOG_RAISIN_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate toxic raisin mass and approximate raisin count for dogs.',
  asideAriaLabel: 'Interactive Dog Raisin Toxicity Calculator',
  tocItems: DOG_RAISIN_TOC,
  GuideArticle: DogRaisinToxicityGuideArticle,
  faqs: DOG_RAISIN_FAQS,
  countryRules: null,
};
