import type { ToolPageDetail } from '@/tools/page-detail';
import { DogChocolateToxicityGuideArticle } from './DogChocolateToxicityGuideArticle';
import { DOG_CHOCOLATE_FAQS, DOG_CHOCOLATE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational dog chocolate toxicity screen — contact a veterinarian for any ingestion.',
  asideAriaLabel: 'Interactive Dog Chocolate Toxicity Calculator',
  tocItems: DOG_CHOCOLATE_TOC,
  GuideArticle: DogChocolateToxicityGuideArticle,
  faqs: DOG_CHOCOLATE_FAQS,
  countryRules: null,
};
