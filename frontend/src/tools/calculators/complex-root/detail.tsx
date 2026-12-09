import type { ToolPageDetail } from '@/tools/page-detail';
import { ComplexRootGuideArticle } from './ComplexRootGuideArticle';
import { CR_FAQS, CR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find all nth roots of a complex number in Cartesian or polar form — with De Moivre steps and a complex-plane plot.',
  asideAriaLabel: 'Interactive Complex Root Calculator',
  tocItems: CR_TOC_ITEMS,
  GuideArticle: ComplexRootGuideArticle,
  faqs: CR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
