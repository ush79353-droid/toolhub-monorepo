import type { ToolPageDetail } from '@/tools/page-detail';
import { HammingDistanceGuideArticle } from './HammingDistanceGuideArticle';
import { HAMMING_FAQS, HAMMING_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Count differing bit positions between two equal-length binary strings, or between non-negative decimals after binary conversion and equal-width padding.',
  asideAriaLabel: 'Interactive Hamming Distance Calculator',
  tocItems: HAMMING_TOC_ITEMS,
  GuideArticle: HammingDistanceGuideArticle,
  faqs: HAMMING_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
