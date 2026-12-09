import type { ToolPageDetail } from '@/tools/page-detail';
import { SubsetGuideArticle } from './SubsetGuideArticle';
import { SUB_FAQS, SUB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find all subsets and proper subsets, check ⊆ / ⊂ relationships, and compute 2ⁿ and 2ⁿ − 1 with step-by-step set theory.',
  asideAriaLabel: 'Interactive Subset Calculator',
  tocItems: SUB_TOC_ITEMS,
  GuideArticle: SubsetGuideArticle,
  faqs: SUB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
