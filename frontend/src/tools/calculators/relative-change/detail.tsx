import type { ToolPageDetail } from '@/tools/page-detail';
import { RelativeChangeGuideArticle } from './RelativeChangeGuideArticle';
import { RC_FAQS, RC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Measure how much a value moved relative to its start — as a decimal and as a percentage, using |initial| in the denominator.',
  asideAriaLabel: 'Interactive Relative Change Calculator',
  tocItems: RC_TOC_ITEMS,
  GuideArticle: RelativeChangeGuideArticle,
  faqs: RC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
