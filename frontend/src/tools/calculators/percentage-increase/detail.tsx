import type { ToolPageDetail } from '@/tools/page-detail';
import { PercentageIncreaseGuideArticle } from './PercentageIncreaseGuideArticle';
import { PI_FAQS, PI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Measure how much a value grew relative to its original amount — plus decrease, signed change, and reverse helpers.',
  asideAriaLabel: 'Interactive Percentage Increase Calculator',
  tocItems: PI_TOC_ITEMS,
  GuideArticle: PercentageIncreaseGuideArticle,
  faqs: PI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
