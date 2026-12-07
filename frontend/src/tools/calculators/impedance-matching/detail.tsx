import type { ToolPageDetail } from '@/tools/page-detail';
import { ImpedanceMatchingGuideArticle } from './ImpedanceMatchingGuideArticle';
import { IM_FAQS, IM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Design L, Pi, or T matching networks for complex source and load impedances—with verified Zin and a frequency-response plot.',
  asideAriaLabel: 'Interactive Impedance Matching Calculator',
  tocItems: IM_TOC_ITEMS,
  GuideArticle: ImpedanceMatchingGuideArticle,
  faqs: IM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

