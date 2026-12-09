import type { ToolPageDetail } from '@/tools/page-detail';
import { PercentagePointGuideArticle } from './PercentagePointGuideArticle';
import { PP_FAQS, PP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find the percentage point gap between two rates, the relative percent change, and convert to basis points — without mixing up pp and %.',
  asideAriaLabel: 'Interactive Percentage Point Calculator',
  tocItems: PP_TOC_ITEMS,
  GuideArticle: PercentagePointGuideArticle,
  faqs: PP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
