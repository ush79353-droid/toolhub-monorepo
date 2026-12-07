import type { ToolPageDetail } from '@/tools/page-detail';
import { ConcreteBlockGuideArticle } from './ConcreteBlockGuideArticle';
import { CONCRETE_BLOCK_FAQS, CONCRETE_BLOCK_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate CMU count, mortar bags, and block cost from wall and block face sizes.',
  asideAriaLabel: 'Interactive Concrete Block Calculator',
  tocItems: CONCRETE_BLOCK_TOC,
  GuideArticle: ConcreteBlockGuideArticle,
  faqs: CONCRETE_BLOCK_FAQS,
  countryRules: null,
};
