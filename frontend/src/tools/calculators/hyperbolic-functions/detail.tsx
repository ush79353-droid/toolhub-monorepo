import type { ToolPageDetail } from '@/tools/page-detail';
import { HyperbolicFunctionsGuideArticle } from './HyperbolicFunctionsGuideArticle';
import { HYP_FAQS, HYP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute sinh, cosh, tanh, coth, sech, csch and their inverses — with domains, precision, steps, and live graphs.',
  asideAriaLabel: 'Interactive Hyperbolic Functions Calculator',
  tocItems: HYP_TOC_ITEMS,
  GuideArticle: HyperbolicFunctionsGuideArticle,
  faqs: HYP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
