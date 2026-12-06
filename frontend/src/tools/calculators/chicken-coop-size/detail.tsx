import type { ToolPageDetail } from '@/tools/page-detail';
import { ChickenCoopSizeGuideArticle } from './ChickenCoopSizeGuideArticle';
import { CHICKEN_COOP_SIZE_FAQS, CHICKEN_COOP_SIZE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate minimum chicken coop floor area from flock size and daytime location. Educational husbandry worksheet.',
  asideAriaLabel: 'Interactive Chicken Coop Size Calculator',
  tocItems: CHICKEN_COOP_SIZE_TOC,
  GuideArticle: ChickenCoopSizeGuideArticle,
  faqs: CHICKEN_COOP_SIZE_FAQS,
  countryRules: null,
};
