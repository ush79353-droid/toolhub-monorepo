import type { ToolPageDetail } from '@/tools/page-detail';
import { ConcreteWeightGuideArticle } from './ConcreteWeightGuideArticle';
import { CONCRETE_WEIGHT_FAQS, CONCRETE_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate concrete weight from volume using Omni material densities.',
  asideAriaLabel: 'Interactive Concrete Weight Calculator',
  tocItems: CONCRETE_WEIGHT_TOC,
  GuideArticle: ConcreteWeightGuideArticle,
  faqs: CONCRETE_WEIGHT_FAQS,
  countryRules: null,
};
