import type { ToolPageDetail } from '@/tools/page-detail';
import { InverseVariationGuideArticle } from './InverseVariationGuideArticle';
import { IV_FAQS, IV_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve y = k/x for any missing value among k, x, and y — with steps and a live hyperbola graph.',
  asideAriaLabel: 'Interactive Inverse Variation Calculator',
  tocItems: IV_TOC_ITEMS,
  GuideArticle: InverseVariationGuideArticle,
  faqs: IV_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
