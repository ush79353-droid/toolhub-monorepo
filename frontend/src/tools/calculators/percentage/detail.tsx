import type { ToolPageDetail } from '@/tools/page-detail';
import { PercentageGuideArticle } from './PercentageGuideArticle';
import { PCT_FAQS, PCT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve percent-of, proportion, reverse base, increase/decrease, change, difference, points, and discount problems with live steps.',
  asideAriaLabel: 'Interactive Percentage Calculator',
  tocItems: PCT_TOC_ITEMS,
  GuideArticle: PercentageGuideArticle,
  faqs: PCT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
