import type { ToolPageDetail } from '@/tools/page-detail';
import { PercentageDifferenceGuideArticle } from './PercentageDifferenceGuideArticle';
import { PDIFF_FAQS, PDIFF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare two values symmetrically — absolute difference as a percentage of their average magnitude, with neither treated as the original base.',
  asideAriaLabel: 'Interactive Percentage Difference Calculator',
  tocItems: PDIFF_TOC_ITEMS,
  GuideArticle: PercentageDifferenceGuideArticle,
  faqs: PDIFF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
