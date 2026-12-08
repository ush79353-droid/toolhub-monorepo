import type { ToolPageDetail } from '@/tools/page-detail';
import { ConcreteGuideArticle } from './ConcreteGuideArticle';
import { CONCRETE_FAQS, CONCRETE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'The Concrete Calculator estimates the volume and weight of concrete necessary to cover a given area. Purchasing slightly more concrete than the estimated result can reduce the probability of having insufficient concrete.',
  asideAriaLabel: 'Interactive concrete calculator',
  tocItems: CONCRETE_TOC_ITEMS,
  GuideArticle: ConcreteGuideArticle,
  faqs: CONCRETE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
