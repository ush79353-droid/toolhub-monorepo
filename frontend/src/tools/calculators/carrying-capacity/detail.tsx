import type { ToolPageDetail } from '@/tools/page-detail';
import { CarryingCapacityGuideArticle } from './CarryingCapacityGuideArticle';
import { CARRYING_CAPACITY_FAQS, CARRYING_CAPACITY_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve logistic carrying capacity K from N, population change Cp, and rate r.',
  asideAriaLabel: 'Interactive Carrying Capacity Calculator',
  tocItems: CARRYING_CAPACITY_TOC,
  GuideArticle: CarryingCapacityGuideArticle,
  faqs: CARRYING_CAPACITY_FAQS,
  countryRules: null,
};
