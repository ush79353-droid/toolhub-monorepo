import type { ToolPageDetail } from '@/tools/page-detail';
import { SunbathingGuideArticle } from './SunbathingGuideArticle';
import { SB_FAQS, SB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational UV exposure and sunburn-risk estimator—not a recommendation to tan or stay in the sun until skin darkens.',
  asideAriaLabel: 'Interactive Sunbathing Calculator',
  tocItems: SB_TOC_ITEMS,
  GuideArticle: SunbathingGuideArticle,
  faqs: SB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

