import type { ToolPageDetail } from '@/tools/page-detail';
import { DogOnionToxicityGuideArticle } from './DogOnionToxicityGuideArticle';
import { DOG_ONION_FAQS, DOG_ONION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate onion toxicity gram thresholds for dogs and compare intake.',
  asideAriaLabel: 'Interactive Dog Onion Toxicity Calculator',
  tocItems: DOG_ONION_TOC,
  GuideArticle: DogOnionToxicityGuideArticle,
  faqs: DOG_ONION_FAQS,
  countryRules: null,
};
