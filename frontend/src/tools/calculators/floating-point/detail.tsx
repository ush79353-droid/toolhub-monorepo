import type { ToolPageDetail } from '@/tools/page-detail';
import { FloatingPointGuideArticle } from './FloatingPointGuideArticle';
import { FP_FAQS, FP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Inspect IEEE 754 Float16, Float32, and Float64 encodings—sign, exponent, fraction, hex, and rounding error from decimal or binary input.',
  asideAriaLabel: 'Interactive Floating-Point Calculator',
  tocItems: FP_TOC_ITEMS,
  GuideArticle: FloatingPointGuideArticle,
  faqs: FP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

