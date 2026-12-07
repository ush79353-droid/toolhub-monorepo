import type { ToolPageDetail } from '@/tools/page-detail';
import { CoronavirusMaskGuideArticle } from './CoronavirusMaskGuideArticle';
import { CM_FAQS, CM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate face mask quantities, disposable or reusable supply plans, inventory gaps, and purchase costs for a period you choose—planning only, not medical advice or infection-risk scoring.',
  asideAriaLabel: 'Interactive Coronavirus Mask Calculator',
  tocItems: CM_TOC_ITEMS,
  GuideArticle: CoronavirusMaskGuideArticle,
  faqs: CM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

