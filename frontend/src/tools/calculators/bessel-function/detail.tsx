import type { ToolPageDetail } from '@/tools/page-detail';
import { BesselFunctionGuideArticle } from './BesselFunctionGuideArticle';
import { BESSEL_FAQS, BESSEL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Evaluate Bessel Jₙ and Yₙ for real or complex arguments, with recurrence-based derivatives and educational plots.',
  asideAriaLabel: 'Interactive Bessel Function Calculator',
  tocItems: BESSEL_TOC_ITEMS,
  GuideArticle: BesselFunctionGuideArticle,
  faqs: BESSEL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
