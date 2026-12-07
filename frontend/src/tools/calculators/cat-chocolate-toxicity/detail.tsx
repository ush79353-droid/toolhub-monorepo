import type { ToolPageDetail } from '@/tools/page-detail';
import { CatChocolateToxicityGuideArticle } from './CatChocolateToxicityGuideArticle';
import { CAT_CHOCOLATE_FAQS, CAT_CHOCOLATE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational methylxanthine dose screen after a cat eats chocolate — call a vet for any ingestion.',
  asideAriaLabel: 'Interactive Cat Chocolate Toxicity Calculator',
  tocItems: CAT_CHOCOLATE_TOC,
  GuideArticle: CatChocolateToxicityGuideArticle,
  faqs: CAT_CHOCOLATE_FAQS,
  countryRules: null,
};
