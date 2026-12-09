import type { ToolPageDetail } from '@/tools/page-detail';
import { PercentageDecreaseGuideArticle } from './PercentageDecreaseGuideArticle';
import { PD_FAQS, PD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find how much a value fell relative to its initial amount — plus absolute difference, remaining share, and reverse helpers.',
  asideAriaLabel: 'Interactive Percentage Decrease Calculator',
  tocItems: PD_TOC_ITEMS,
  GuideArticle: PercentageDecreaseGuideArticle,
  faqs: PD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
