import type { ToolPageDetail } from '@/tools/page-detail';
import { PowerSetGuideArticle } from './PowerSetGuideArticle';
import { PS_FAQS, PS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Generate 𝒫(A) for up to 10 elements — every subset, cardinality 2ⁿ, and a live step-by-step walkthrough.',
  asideAriaLabel: 'Interactive Power Set Calculator',
  tocItems: PS_TOC_ITEMS,
  GuideArticle: PowerSetGuideArticle,
  faqs: PS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
